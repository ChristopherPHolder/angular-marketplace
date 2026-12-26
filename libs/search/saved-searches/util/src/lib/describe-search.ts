import { FilterValue } from '@marketplace/core/catalog/util';
import { readSearch, toSearchParams } from '@marketplace/core/search/util';

const idsIn = (value: FilterValue | undefined): readonly string[] =>
  Array.isArray(value) ? value : [];

export const categoriesIn = (query: string): readonly string[] =>
  idsIn(readSearch(query).filters['categoryId']);

/** What a list and a message call it: `oak table, Tables`. */
export function nameOfSearch(
  query: string,
  {
    categories,
    types,
  }: {
    /** The names of its categories. */
    readonly categories: readonly string[];
    /** What the market calls its types. */
    readonly types: Readonly<Record<string, string>>;
  },
): string | undefined {
  const { text, filters } = readSearch(query);
  const said = [
    text,
    ...categories,
    ...idsIn(filters['type']).map((type) => types[type] ?? type),
  ].filter(Boolean);
  return said.join(', ').slice(0, 80) || undefined;
}

/** A page of the market, with what belongs into its address. */
export interface Place {
  readonly path: string;
  readonly params: Readonly<Record<string, string>>;
}

/**
 * Where to look at what it finds, with the newest first. The page of a category
 * says more than the results do.
 */
export function placeOf(query: string, hasCategoryPages: boolean): Place {
  const asked = { ...readSearch(query), sort: '-publishedAt' };
  const [category, ...others] = categoriesIn(query);
  if (!hasCategoryPages || !category || others.length) {
    return { path: 'search/results', params: toSearchParams(asked) };
  }
  const filters = Object.fromEntries(
    Object.entries(asked.filters).filter(([name]) => name !== 'categoryId'),
  );
  return {
    path: `discovery/categories/category/${category}`,
    params: toSearchParams({ ...asked, filters }),
  };
}
