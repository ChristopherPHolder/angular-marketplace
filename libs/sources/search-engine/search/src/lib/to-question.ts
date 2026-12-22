import { FilterValue, isFilterSet } from '@marketplace/core/catalog/util';
import type { SearchRequest } from '@marketplace/core/search/contract';
import type { SearchQuestion } from '@marketplace/sources/search-engine/connection';

/** What we ask, in the words of the search engine. */
export function toQuestion({
  text,
  filters,
  sort,
  page,
  pageSize,
  facets,
}: SearchRequest): SearchQuestion {
  const wanted = Object.entries(filters).filter(([, filter]) =>
    isFilterSet(filter),
  );
  return {
    query: text.trim(),
    facetFilters: wanted
      .map(([name, filter]) => wordFilters(name, filter))
      .filter((group) => group.length > 0),
    numericFilters: wanted.flatMap(([name, filter]) =>
      numberFilters(name, filter),
    ),
    sort: sort
      ? `${sort.replace(/^-/, '')}:${sort.startsWith('-') ? 'desc' : 'asc'}`
      : null,
    page: page - 1,
    hitsPerPage: pageSize,
    facets,
  };
}

/** Any of these will do. "No" also means that nobody said anything about it. */
function wordFilters(name: string, filter: FilterValue): readonly string[] {
  if (typeof filter === 'boolean')
    return [filter ? `${name}:true` : `${name}:-true`];
  return isRange(filter) ? [] : filter.map((word) => `${name}:${word}`);
}

function numberFilters(name: string, filter: FilterValue): readonly string[] {
  if (!isRange(filter)) return [];
  const { min, max } = filter;
  return [
    ...(min === undefined ? [] : [`${name}>=${min}`]),
    ...(max === undefined ? [] : [`${name}<=${max}`]),
  ];
}

function isRange(
  filter: FilterValue,
): filter is Exclude<FilterValue, boolean | readonly string[]> {
  return typeof filter === 'object' && !Array.isArray(filter);
}
