import { Context, Effect, Layer, Semaphore } from 'effect';
import { Conflict, Unreadable } from '@marketplace/server/http';
import { presets as allPresets } from '@marketplace/server/markets';
import { Markets, OpenMarket } from '@marketplace/server/open-market';
import { KeptData } from '@marketplace/server/storage';
import { NewMarket, defineMarket } from './define-market';

/** What a new market can look like. */
export const presets = Object.values(allPresets);

/** What was asked for, and whether it waits for somebody to open it. */
interface SavedMarket extends NewMarket {
  /** Missing for those from before a market could wait. */
  readonly startsClosed?: boolean;
}

/**
 * A market that starts from a preset and does business like one that runs, or
 * nothing when one of the two isn't there.
 */
const runNewMarket = Effect.fnUntraced(function* (wanted: SavedMarket) {
  const markets = yield* Markets;
  const like = yield* markets.find(wanted.like);
  const preset = presets.find(({ name }) => name === wanted.preset);
  if (!like || !preset) return undefined;
  const { definition } = like;
  const configuration = yield* like.configuration;
  return yield* markets.open({
    ...defineMarket(wanted, preset, { definition, configuration }),
    startsClosed: wanted.startsClosed,
  });
});

/**
 * The markets somebody made here, in the studio or through an agent. They are
 * running again before the first request, and a new one is only for its staff
 * until they open it.
 */
export class NewMarkets extends Context.Service<
  NewMarkets,
  {
    readonly start: (
      wanted: NewMarket,
    ) => Effect.Effect<OpenMarket, Conflict | Unreadable>;
  }
>()('marketplace/server/publishing/NewMarkets') {
  static readonly layer = Layer.effect(
    NewMarkets,
    Effect.gen(function* () {
      const markets = yield* Markets;
      const saved = (yield* KeptData).records<SavedMarket>('markets');
      const run = (wanted: SavedMarket) =>
        Effect.provideService(runNewMarket(wanted), Markets, markets);
      // Two people could want the same address at the same time.
      const oneAtATime = yield* Semaphore.make(1);

      // In the order they were made: one may be like an earlier one.
      for (const [address, wanted] of saved.entries()) {
        if (!(yield* markets.find(address))) yield* run(wanted);
      }

      return NewMarkets.of({
        start: Effect.fn('NewMarkets.start')(function* (asked) {
          if (yield* markets.find(asked.market)) {
            return yield* new Conflict({
              message: 'There is a market at this address already',
            });
          }
          const wanted = { ...asked, startsClosed: true };
          const market = yield* run(wanted);
          if (!market) {
            return yield* new Unreadable({
              message: 'Nothing to start this market from',
            });
          }
          saved.set(asked.market, wanted);
          return market;
        }, oneAtATime.withPermits(1)),
      });
    }),
  );
}
