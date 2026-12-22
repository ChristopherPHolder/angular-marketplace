import { Category } from '@marketplace/entities/category/model';

/** A category at the top, with what belongs to it. */
export interface CategoryMenuGroup {
  readonly category: Category;
  readonly children: readonly Category[];
}

/** Whatever has no parent among them comes to the top, so nothing gets lost. */
export function groupCategories(
  categories: readonly Category[],
): readonly CategoryMenuGroup[] {
  const ids = new Set(categories.map(({ id }) => id));
  return categories
    .filter(({ parentId }) => !parentId || !ids.has(parentId))
    .map((category) => ({
      category,
      children: categories.filter(({ parentId }) => parentId === category.id),
    }));
}
