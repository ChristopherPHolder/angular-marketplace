import {
  AttributeValues,
  matchesFilters,
  numberIn,
  wordsIn,
} from '@marketplace/core/catalog/util';
import { Facet, SearchQuery, SearchResult } from './search-query';

/** How to look inside the things that are searched. */
export interface Searchable<T> {
  readonly text: (item: T) => string;
  readonly values: (item: T) => AttributeValues;
  readonly pageSize?: number;
  /** The attributes to count the options of. */
  readonly facets?: readonly string[];
}

/** Searches a list that is already here, such as the saved listings. */
export function searchWithin<T>(
  items: readonly T[],
  { text, filters, sort, page }: SearchQuery,
  { text: textOf, values, pageSize = 24, facets = [] }: Searchable<T>,
): SearchResult<T> {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  // Each item's values are made once: sorting asks for them at every comparison.
  const known = new Map<T, AttributeValues>();
  const valuesOf = (item: T) => {
    let own = known.get(item);
    if (!own) known.set(item, (own = values(item)));
    return own;
  };
  const found = items.filter((item) => {
    const own = textOf(item).toLowerCase();
    return (
      words.every((word) => own.includes(word)) &&
      matchesFilters(valuesOf(item), filters)
    );
  });
  const name = sort.replace(/^-/, '');
  if (name) {
    const direction = sort.startsWith('-') ? -1 : 1;
    found.sort(
      (a, b) => direction * compare(valuesOf(a)[name], valuesOf(b)[name]),
    );
  }
  const start = (page - 1) * pageSize;
  return {
    items: found.slice(start, start + pageSize),
    total: found.length,
    pageSize,
    facets: facets.map((facet) => countOptions(facet, found.map(valuesOf))),
  };
}

function compare(a: unknown, b: unknown): number {
  const [left, right] = [numberIn(a), numberIn(b)];
  if (left !== undefined && right !== undefined) return left - right;
  return String(a ?? '').localeCompare(String(b ?? ''));
}

function countOptions(name: string, all: readonly AttributeValues[]): Facet {
  const counts = new Map<string, number>();
  for (const values of all) {
    // The words a filter compares with, so the count is what it will find.
    for (const word of new Set(wordsIn(values[name]))) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }
  const options = [...counts].map(([value, count]) => ({ value, count }));
  return { name, options: options.sort((a, b) => b.count - a.count) };
}
