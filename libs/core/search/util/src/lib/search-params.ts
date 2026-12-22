import {
  FilterValue,
  RangeFilter,
  isFilterSet,
} from '@marketplace/core/catalog/util';
import { SearchQuery } from './search-query';

/** Keeps filters apart from other things in the address, such as `utm_source`. */
const FILTER = 'f.';
const RANGE = /^(-?\d+(?:\.\d+)?)?\.\.(-?\d+(?:\.\d+)?)?$/;

type Params = Readonly<Record<string, unknown>>;

/**
 * The query as it stands in the address:
 * `?q=loft&f.rooms=2..4&f.heating=Gas|Heat pump&f.balcony=true&sort=-rent&page=2`.
 * Leaves out what is the same as not saying it.
 */
export function toSearchParams(query: SearchQuery): Record<string, string> {
  const { text, filters, sort, page } = query;
  const params: Record<string, string> = {};
  if (text) params['q'] = text;
  // In a fixed order, so the same search always has the same address.
  for (const name of Object.keys(filters).sort()) {
    if (isFilterSet(filters[name])) {
      params[FILTER + name] = writeFilter(filters[name]);
    }
  }
  if (sort) params['sort'] = sort;
  if (page > 1) params['page'] = String(page);
  return params;
}

/** People edit addresses, so anything that makes no sense is ignored. */
export function fromSearchParams(params: Params): SearchQuery {
  const filters = Object.entries(params)
    .filter(([name, value]) => name.startsWith(FILTER) && read(value))
    .map(([name, value]) => [
      name.slice(FILTER.length),
      readFilter(read(value)),
    ]);
  const page = Math.floor(Number(read(params['page'])));
  return {
    text: read(params['q']).trim(),
    filters: Object.fromEntries(filters),
    sort: read(params['sort']),
    page: page > 1 && page < Infinity ? page : 1,
  };
}

/** The parameters of an address that don't belong to the search. */
export function otherParams(params: Params): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([name]) =>
        !name.startsWith(FILTER) && !['q', 'sort', 'page'].includes(name),
    ),
  );
}

function read(value: unknown): string {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === 'string' ? first : '';
}

function writeFilter(filter: FilterValue): string {
  if (typeof filter === 'boolean') return String(filter);
  if (!Array.isArray(filter)) {
    const { min = '', max = '' } = filter as RangeFilter;
    return `${min}..${max}`;
  }
  const options = filter
    .map((option) => option.replace(/[|%]/g, encodeURIComponent))
    .join('|');
  // An option called "true" must not come back as a yes.
  return isAmbiguous(options) ? `${options}|` : options;
}

function readFilter(text: string): FilterValue {
  if (text === 'true' || text === 'false') return text === 'true';
  const range = RANGE.exec(text);
  if (range) {
    const [, min, max] = range;
    return {
      ...(min !== undefined && { min: Number(min) }),
      ...(max !== undefined && { max: Number(max) }),
    };
  }
  return text
    .split('|')
    .filter(Boolean)
    .map((option) =>
      option.replace(/%7C|%25/gi, (code) => decodeURIComponent(code)),
    );
}

function isAmbiguous(text: string): boolean {
  return text === 'true' || text === 'false' || RANGE.test(text);
}
