import { FilterValues } from '@marketplace/core/catalog/util';

/** What somebody is looking for. Everything about it fits in the web address. */
export interface SearchQuery {
  readonly text: string;
  readonly filters: FilterValues;
  /** Such as `price` or `-price` for the highest first. Empty means the best match. */
  readonly sort: string;
  /** Starts at 1. */
  readonly page: number;
}

export const EMPTY_QUERY: SearchQuery = {
  text: '',
  filters: {},
  sort: '',
  page: 1,
};

export interface FacetOption {
  readonly value: string;
  readonly count: number;
}

/** What a filter would leave over, so nobody picks something that finds nothing. */
export interface Facet {
  /** The attribute. */
  readonly name: string;
  readonly options: readonly FacetOption[];
}

export interface SearchResult<T> {
  /** One page of them. */
  readonly items: readonly T[];
  /** On all pages together. */
  readonly total: number;
  readonly pageSize: number;
  readonly facets: readonly Facet[];
}

export function pageCount({
  total,
  pageSize,
}: Pick<SearchResult<unknown>, 'total' | 'pageSize'>): number {
  return Math.max(1, Math.ceil(total / pageSize));
}
