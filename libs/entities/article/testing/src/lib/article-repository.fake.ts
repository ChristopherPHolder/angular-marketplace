import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  Article,
  ArticleDraft,
  canArticleBecome,
  selectArticles,
} from '@marketplace/entities/article/model';
import { articleMother } from './article.mother';

/**
 * Keeps articles in memory and really lists, finds and changes them.
 * Tell it what there is with `setArticles()`.
 */
@Service({ autoProvided: false })
export class ArticleRepositoryFake
  implements Pick<ArticleRepository, keyof ArticleRepository>
{
  private items: readonly Article[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setArticles(items: readonly Article[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getArticles(): readonly Article[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Article>> {
    this.check();
    return selectArticles(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Article[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Article> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no article ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ArticleDraft): Promise<Article> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = articleMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ArticleDraft>): Promise<Article> {
    const before = await this.get(id);
    if (changes.status && !canArticleBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideArticleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ArticleRepositoryFake,
    { provide: ArticleRepository, useExisting: ArticleRepositoryFake },
  ]);
}
