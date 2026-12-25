import { Effect, Semaphore } from 'effect';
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
  /** What it was fed, until the index has it. */
  let waiting: readonly FindableListing[] | undefined;

  /** One search fills the index, and whoever comes meanwhile waits as well. */
  const filled = Semaphore.makeUnsafe(1).withPermit(
    Effect.suspend(() => {
      if (!waiting) return Effect.void;
      const records = waiting
        .filter(isFindable)
        .map((listing) => toSearchRecord(listing, market));
      waiting = undefined;
      return account.replaceAll(records);
    }).pipe(
      // What is in there is a little old then, which is better than no search at all.
      Effect.catchCause((cause) =>
        Effect.logWarning('The search engine could not be filled', cause),
      ),
      // The others still want it when somebody leaves.
      Effect.uninterruptible,
    ),
  );

  return {
    feed(listings) {
      waiting = listings;
    },
    search: Effect.fnUntraced(function* (request: SearchRequest) {
      yield* filled;
      const { hits, nbHits, facets } = yield* account.search(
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
    }),
    suggest({ text, limit }) {
      const prefix = text.trim();
      if (!prefix) return Effect.succeed([]);
      return Effect.andThen(filled, account.suggest(prefix, limit));
    },
  };
}
