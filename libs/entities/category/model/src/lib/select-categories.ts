import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Category } from './category';

/** From the start, unless asked otherwise. */
export const STANDARD_CATEGORY_SORT = 'position';

/** The words one is found by. */
export function categoryWords(category: Category): string {
  return [category.name, category.description, category.path]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCategories(
  categories: readonly Category[],
  {
    text = '',
    sort = STANDARD_CATEGORY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Category> {
  const { items, total } = searchWithin(
    categories,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: categoryWords, values: (category) => ({ ...category }), pageSize },
  );
  return { items, total, page, pageSize };
}
