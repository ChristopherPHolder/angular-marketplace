import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import {
  Article,
  ArticleDraft,
  ArticleStatus,
  nextArticleStatuses,
} from '@marketplace/entities/article/model';
import { ProjectLoader } from '@marketplace/entities/project/data-access';
import { Project } from '@marketplace/entities/project/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ArticleStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'draft', label: 'Back to draft' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** What teams learned, kept for the next one. */
@Service()
export class LessonsStore {
  private readonly articlesLoader = inject(ArticleLoader);
  private readonly projectsLoader = inject(ProjectLoader);
  private readonly repository = inject(ArticleRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Articles, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Article> | undefined> {
    const found = this.articlesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Article | undefined> {
    return this.articlesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(article: Article): readonly NextStep<ArticleStatus>[] {
    const next = nextArticleStatuses(article);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(article: Article, status: ArticleStatus): Promise<Article> {
    const moved = await this.repository.change(article.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ArticleDraft): Promise<Article> {
    const article = await this.repository.create(draft);
    this.refresh();
    return article;
  }

  async change(id: string, changes: Partial<ArticleDraft>): Promise<Article> {
    const article = await this.repository.change(id, changes);
    this.refresh();
    return article;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  projects(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Project> | undefined> {
    return this.projectsLoader.list(request);
  }

  project(id: () => string | undefined): ResourceRef<Project | undefined> {
    return this.projectsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `propose-an-improvement`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `projects/lessons/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
