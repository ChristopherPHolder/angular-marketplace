import {
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { RecordEntry, RecordHistories } from '@marketplace/core/activity/util';
import {
  ListRequest,
  Page,
  reloadOn,
  wholeList,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ContentBlock } from '@marketplace/core/editor/util';
import { Modules } from '@marketplace/core/modules/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import {
  Article,
  ArticleDraft,
  ArticleKind,
  ArticleStatus,
  ArticleWords,
  publishArticle,
} from '@marketplace/entities/article/model';
import {
  APPROVALS,
  ArticlePerson,
  PublishStep,
  canWriteArticle,
  copyArticle,
  publishRefusal,
  startArticle,
} from '@marketplace/content/articles/util';

export const ARTICLES_ON_A_PAGE = 20;
/** To know every topic. */
const MOST = 1000;

/** The articles of a market, for the people who write them. */
@Service()
export class ArticleStore {
  private readonly repository = inject(ArticleRepository);
  private readonly loader = inject(ArticleLoader);
  private readonly histories = inject(RecordHistories);
  private readonly market = inject(MarketStore);
  private readonly modules = inject(Modules);
  private readonly permissions = inject(Permissions);
  private readonly session = inject(Session);
  /** One more after every change, so that whoever shows articles loads them again. */
  private readonly changes = signal(0);

  private readonly person = computed<ArticlePerson>(() => ({
    id: this.session.user()?.id ?? '',
    can: (permission) => this.permissions.can(permission),
  }));

  /** Of this kind, or of every kind. */
  canWrite(kind?: ArticleKind): boolean {
    return canWriteArticle(this.person(), kind);
  }

  /**
   * A market with approvals lets nobody put their own words online. The server
   * checks this again.
   * @param isChanged somebody wrote something here that isn't saved yet
   */
  canPublish(article: Article, isChanged = false): boolean {
    const asks = this.modules.isOn(APPROVALS);
    const isOwn = isChanged && asks;
    return !isOwn && !publishRefusal(article, this.person(), asks);
  }

  list(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Article> | undefined> {
    return this.follow(
      this.loader.list(() => ({ pageSize: ARTICLES_ON_A_PAGE, ...request() })),
    );
  }

  article(id: () => string | undefined): ResourceRef<Article | undefined> {
    return this.follow(this.loader.one(id));
  }

  /** Topics somebody used already, so that there is only one name for each. */
  topics(): ResourceRef<readonly string[] | undefined> {
    return resource({
      id: `article-topics:${this.market.configuration().market}`,
      loader: async () => {
        const all = await wholeList((ask) => this.repository.list(ask), MOST);
        const topics = new Set(all.map(({ topic }) => topic));
        return [...topics].filter(Boolean).sort();
      },
    });
  }

  /** What happened to it, the latest first. */
  history(
    id: () => string | undefined,
  ): ResourceRef<readonly RecordEntry[] | undefined> {
    return this.follow(
      resource({
        params: id,
        loader: ({ params }) =>
          this.histories.of({ entities: 'articles', id: params }),
      }),
    );
  }

  /**
   * In the language of the market. Others come from the translation desk.
   * @param body instead of what articles of this kind usually start with
   */
  start(
    title: string,
    kind: ArticleKind,
    body?: readonly ContentBlock[],
  ): Promise<Article> {
    const { language } = this.market.configuration();
    const draft = startArticle(title, {
      kind,
      language: language.split('-')[0],
      authorId: this.userId(),
    });
    return this.create(body ? { ...draft, body } : draft);
  }

  copy(article: Article, title: string): Promise<Article> {
    return this.create(copyArticle(article, title, this.userId()));
  }

  change(id: string, changes: Partial<ArticleDraft>): Promise<Article> {
    return this.andRefresh(this.repository.change(id, changes));
  }

  /**
   * What somebody wrote. Everybody reads the article already when it is
   * online, so there it waits until somebody publishes it.
   */
  write(
    { id, status, stage }: Article,
    words: ArticleWords,
    others: Partial<ArticleDraft> = {},
  ): Promise<Article> {
    return this.change(id, {
      ...others,
      ...(status === 'published' ? { changes: words } : words),
      // Whoever approved it hasn't read this.
      ...(stage !== 'writing' && { stage: 'writing' }),
    });
  }

  publish(article: Article): Promise<Article> {
    return this.change(article.id, {
      ...publishArticle(article),
      stage: 'approved',
      reviewerId: this.userId(),
    });
  }

  schedule({ id }: Article, publishAt: string): Promise<Article> {
    return this.change(id, {
      status: 'scheduled',
      publishAt,
      stage: 'approved',
      reviewerId: this.userId(),
    });
  }

  /** What somebody does next with an article, whichever page they are on. */
  take(article: Article, step: PublishStep): Promise<Article> {
    switch (step.to) {
      case 'published':
        return this.publish(article);
      case 'scheduled':
        return this.schedule(article, step.publishAt);
      case 'review':
        return this.askForApproval(article);
      default:
        return this.move(article.id, step.to);
    }
  }

  move(id: string, status: ArticleStatus): Promise<Article> {
    return this.change(id, { status });
  }

  askForApproval({ id }: Article): Promise<Article> {
    return this.change(id, { stage: 'review' });
  }

  async remove(id: string): Promise<void> {
    await this.andRefresh(this.repository.remove(id));
  }

  private create(draft: ArticleDraft): Promise<Article> {
    return this.andRefresh(this.repository.create(draft));
  }

  private userId(): string {
    const id = this.session.user()?.id;
    if (!id) throw new Error('Only somebody who is signed in writes');
    return id;
  }

  private follow<R extends ResourceRef<unknown>>(shown: R): R {
    return reloadOn(shown, () => this.changes());
  }

  private async andRefresh<T>(change: Promise<T>): Promise<T> {
    const result = await change;
    this.changes.update((count) => count + 1);
    return result;
  }
}
