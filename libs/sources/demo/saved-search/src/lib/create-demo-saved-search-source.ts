import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { DataSource } from '@marketplace/core/sources/util';
import {
  SAVED_SEARCH_KIND,
  SavedSearch,
  SavedSearchDraft,
  savedSearchProblem,
} from '@marketplace/entities/saved-search/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeSavedSearches } from './make-saved-searches';

/** Saved searches that live in memory. What people change stays until the server stops. */
export function createDemoSavedSearchSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<SavedSearch, SavedSearchDraft> {
  const demo = connection.market(market);
  const settle = (item: SavedSearch): SavedSearch => item;
  const table = demo.tableOf(SAVED_SEARCH_KIND, makeSavedSearches, settle);

  return demoSource<SavedSearch, SavedSearchDraft, SavedSearch>({
    kind: SAVED_SEARCH_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'watching',
      savedAt: now,
      seenAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => savedSearchProblem(after),
  });
}
