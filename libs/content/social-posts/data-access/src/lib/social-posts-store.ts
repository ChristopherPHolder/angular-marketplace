import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MediaStore } from '@marketplace/content/media/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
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
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ArticleStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'archived', label: 'Archive' },
];

/** What the market says on social networks. */
@Service()
export class SocialPostsStore {
  private readonly articlesLoader = inject(ArticleLoader);
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly repository = inject(ArticleRepository);
  private readonly media = inject(MediaStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  mediaAssets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.mediaAssetsLoader.list(request);
  }

  mediaAsset(
    id: () => string | undefined,
  ): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }
}
