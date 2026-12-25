import { Cache, Clock, Context, Duration, Effect, Exit, Layer } from 'effect';
import { SearchSource } from '@marketplace/core/search/contract';
import { publicListings } from '@marketplace/server/entities';
import { Unavailable } from '@marketplace/server/http';
import {
  Item,
  Markets,
  OpenMarket,
  EntityChanges,
} from '@marketplace/server/open-market';

/** What other systems change by themselves is found this much later. */
const MAX_AGE = Duration.toMillis('1 minute');

/** An index that is told what there is. */
interface FedIndex extends SearchSource {
  /** Replaces everything it knew. */
  feed(listings: readonly Item[]): void;
}

/**
 * The index of each market. It gets the listings from us: from every source the
 * market has, and only what everybody may see. Otherwise it would count things
 * nobody finds.
 */
export class SearchIndexes extends Context.Service<
  SearchIndexes,
  {
    readonly of: (
      market: OpenMarket,
    ) => Effect.Effect<SearchSource, Unavailable>;
  }
>()('marketplace/server/search/SearchIndexes') {
  static readonly layer = Layer.effect(
    SearchIndexes,
    Effect.gen(function* () {
      const markets = yield* Markets;
      const changes = yield* EntityChanges;
      const scope = yield* Effect.scope;

      const fill = Effect.fn('SearchIndexes.fill')(function* (market: string) {
        const { data } = (yield* markets.find(market)) ?? {};
        const index = data?.service<SearchSource>('search');
        if (!data || !index || !canBeFed(index)) return;
        index.feed(yield* publicListings(data));
      });

      /** When each index was filled. Whoever comes in the meantime waits as well. */
      const filledAt = yield* Cache.makeWith(
        (market: string) =>
          Effect.tap(Clock.currentTimeMillis, () => fill(market)),
        {
          capacity: Number.POSITIVE_INFINITY,
          // After it went wrong, the next search tries again.
          timeToLive: (exit) =>
            Exit.isSuccess(exit) ? Duration.infinity : Duration.zero,
        },
      );

      // The next search finds what somebody just changed.
      yield* changes.listen(
        ({ kind, market }) =>
          kind === 'listing'
            ? Cache.invalidate(filledAt, market.name)
            : Effect.void,
        { when: 'at-once' },
      );

      return SearchIndexes.of({
        of: Effect.fnUntraced(function* ({ name, data }) {
          const index = data.service<SearchSource>('search');
          if (!index) {
            return yield* new Unavailable({
              message: 'Search is not available right now',
            });
          }
          if (!canBeFed(index)) return index;
          const filled = yield* Cache.get(filledAt, name);
          const now = yield* Clock.currentTimeMillis;
          if (now - filled > MAX_AGE) {
            yield* Cache.set(filledAt, name, now);
            // Nobody waits for a system that may be slow today. Without an
            // answer, the index stays as it is.
            yield* fill(name).pipe(
              Effect.catchCause((cause) =>
                Effect.logError('Filling the index again', cause),
              ),
              Effect.forkIn(scope),
            );
          }
          return index;
        }),
      });
    }),
  );
}

const canBeFed = (index: SearchSource): index is FedIndex => 'feed' in index;
