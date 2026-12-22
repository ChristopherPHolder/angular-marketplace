import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { SourceConnection } from './source-connection';

/** From the start, unless asked otherwise. */
export const STANDARD_SOURCE_CONNECTION_SORT = 'name';

/** The words one is found by. */
export function sourceConnectionWords(
  sourceConnection: SourceConnection,
): string {
  return [
    sourceConnection.name,
    sourceConnection.source,
    sourceConnection.lastError,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSourceConnections(
  sourceConnections: readonly SourceConnection[],
  {
    text = '',
    sort = STANDARD_SOURCE_CONNECTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<SourceConnection> {
  const { items, total } = searchWithin(
    sourceConnections,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: sourceConnectionWords,
      values: (sourceConnection) => ({ ...sourceConnection }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
