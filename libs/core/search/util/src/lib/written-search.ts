import { fromSearchParams, toSearchParams } from './search-params';
import { EMPTY_QUERY, SearchQuery } from './search-query';

/**
 * What somebody looks for in one line: `f.price=..200&q=lamp`. Not its order, and
 * not its page. The same search is always written the same.
 */
export function writtenSearch({
  text,
  filters,
}: Pick<SearchQuery, 'text' | 'filters'>): string {
  const written = new URLSearchParams(
    toSearchParams({ ...EMPTY_QUERY, text: text.trim(), filters }),
  );
  written.sort();
  return written.toString();
}

/** The other way around. */
export const readSearch = (written: string): SearchQuery =>
  fromSearchParams(Object.fromEntries(new URLSearchParams(written)));
