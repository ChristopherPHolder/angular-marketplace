import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type {
  SearchRequest,
  SearchSource,
} from '@marketplace/core/search/contract';
import {
  FindableListing,
  SearchEngineConnection,
  isFindable,
  toSearchRecord,
} from '@marketplace/sources/search-engine/connection';
import { toQuestion } from './to-question';

export interface SearchEngineSearchSource extends SearchSource {
  /**
   * From now on, exactly these can be found. It takes a moment, and the next
   * search waits for it.
   */
  feed(listings: readonly FindableListing[]): void;
}

/** Searches in an index somebody else runs. */
export function createSearchEngineSearchSource(
  market: MarketConfiguration,
  connection: SearchEngineConnection,
): SearchEngineSearchSource {
  const account = connection.account(market);
  let fed: Promise<void> = Promise.resolve();

  return {
    feed(listings) {
      const records = listings
        .filter(isFindable)
        .map((listing) => toSearchRecord(listing, market));
      fed = fed
        .then(() => account.replaceAll(records))
        // What is in there is a little old then, which is better than no search at all.
        .catch(() => undefined);
    },
    async search(request: SearchRequest) {
      await fed;
      const { hits, nbHits, facets } = await account.search(
        toQuestion(request),
      );
      return {
        items: hits.map(({ objectId }) => objectId),
        total: nbHits,
        pageSize: request.pageSize,
        facets: request.facets.map((name) => ({
          name,
          options: Object.entries(facets[name] ?? {})
            .map(([value, count]) => ({ value, count }))
            .sort((one, other) => other.count - one.count),
        })),
      };
    },
    async suggest({ text, limit }) {
      const prefix = text.trim();
      if (!prefix) return [];
      await fed;
      return account.suggest(prefix, limit);
    },
  };
}
