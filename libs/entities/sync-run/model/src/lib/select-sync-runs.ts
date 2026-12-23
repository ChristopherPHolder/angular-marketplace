import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { SyncRun } from './sync-run';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_SYNC_RUN_SORT = '-startedAt';

/** The words one is found by. */
export function syncRunWords(syncRun: SyncRun): string {
  return [syncRun.connectionName, syncRun.job, syncRun.problem]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSyncRuns(
  syncRuns: readonly SyncRun[],
  {
    text = '',
    sort = STANDARD_SYNC_RUN_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<SyncRun> {
  const { items, total } = searchWithin(
    syncRuns,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: syncRunWords, values: (syncRun) => ({ ...syncRun }), pageSize },
  );
  return { items, total, page, pageSize };
}
