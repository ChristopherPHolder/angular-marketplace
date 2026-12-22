import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import {
  Category,
  CategoryDraft,
  canCategoryBecome,
  selectCategories,
} from '@marketplace/entities/category/model';
import { categoryMother } from './category.mother';

/**
 * Keeps categories in memory and really lists, finds and changes them.
 * Tell it what there is with `setCategories()`.
 */
@Service({ autoProvided: false })
export class CategoryRepositoryFake
  implements Pick<CategoryRepository, keyof CategoryRepository>
{
  private items: readonly Category[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCategories(items: readonly Category[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCategories(): readonly Category[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Category>> {
    this.check();
    return selectCategories(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Category[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Category> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no category ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CategoryDraft): Promise<Category> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = categoryMother.build({ status: 'visible', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CategoryDraft>): Promise<Category> {
    const before = await this.get(id);
    if (changes.status && !canCategoryBecome(before, changes.status)) {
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

export function provideCategoryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CategoryRepositoryFake,
    { provide: CategoryRepository, useExisting: CategoryRepositoryFake },
  ]);
}
