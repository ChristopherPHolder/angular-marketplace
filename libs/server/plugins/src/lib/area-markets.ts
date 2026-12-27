import {
  Cache,
  Context,
  Duration,
  Effect,
  Layer,
  Schedule,
  Scope,
} from 'effect';
import { HttpApiMiddleware } from 'effect/http-api';
import { NotFound, StaysUp, refusals } from '@marketplace/server/http';
import { letIn, marketInAddress } from '@marketplace/server/open-market';
import { CurrentVisitor } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { AreaMarket } from './area-market';

/** Every market there is right now, as far as an area needs it. */
export class AreaMarkets extends Context.Service<
  AreaMarkets,
  {
    readonly all: Effect.Effect<readonly AreaMarket[]>;
    readonly named: (name: string) => Effect.Effect<AreaMarket, NotFound>;
  }
>()('marketplace/server/plugins/AreaMarkets') {}

/** The market a request to an area is about. */
export class CurrentAreaMarket extends Context.Service<
  CurrentAreaMarket,
  AreaMarket
>()('marketplace/server/plugins/CurrentAreaMarket') {}

/** For every endpoint of an area. Add it before `FromVisitor`, which says who asks. */
export class InAreaMarket extends HttpApiMiddleware.Service<
  InAreaMarket,
  { provides: CurrentAreaMarket; requires: CurrentVisitor }
>()('marketplace/server/plugins/InAreaMarket', { error: refusals }) {
  static readonly layer = Layer.effect(
    InAreaMarket,
    Effect.gen(function* () {
      const markets = yield* AreaMarkets;
      return InAreaMarket.of((endpoint) =>
        Effect.gen(function* () {
          const market = yield* markets.named(yield* marketInAddress);
          yield* letIn(market);
          return yield* Effect.provideService(
            endpoint,
            CurrentAreaMarket,
            market,
          );
        }),
      );
    }),
  );
}

/**
 * What an area remembers about each market, such as a desk or who is busy. Made
 * when somebody first asks, and only once. What it holds open stays open as long
 * as the area runs, and not only until that first question is answered.
 */
export const forEachMarket = Effect.fnUntraced(function* <State, R>(
  make: (market: AreaMarket) => Effect.Effect<State, never, R>,
) {
  const markets = yield* AreaMarkets;
  const context = yield* Effect.context<R>();
  const states = yield* Cache.make({
    capacity: Number.POSITIVE_INFINITY,
    lookup: (name: string) =>
      markets
        .named(name)
        .pipe(
          Effect.orDie,
          Effect.flatMap(make),
          Effect.provideContext(context),
        ),
  });
  return ({ name }: AreaMarket) => Cache.get(states, name);
});

/**
 * What an area keeps for each market, and finds again after a restart.
 *
 * @param what begins with the area, such as `selling/shipping-profiles`
 */
export const keptForEachMarket = <Kept>(what: string) =>
  forEachMarket(({ name }) =>
    Effect.map(KeptData, (kept) => kept.records<Kept>(`${name}/${what}`)),
  );

/**
 * Looks at every market now and then, for what happens without a request. One
 * that goes wrong is in the log, and has another chance the next time.
 */
export const lookAfterMarkets = <E, R>({
  every,
  what,
  look,
}: {
  readonly every: Duration.Input;
  /** For the log, such as `late claims`. */
  readonly what: string;
  readonly look: (market: AreaMarket) => Effect.Effect<unknown, E, R>;
}): Layer.Layer<never, never, AreaMarkets | Exclude<R, Scope.Scope>> =>
  Layer.effectDiscard(
    Effect.gen(function* () {
      // Whoever runs such a server looks after its markets some other way.
      if (!(yield* StaysUp)) return;
      const markets = yield* AreaMarkets;
      yield* markets.all.pipe(
        Effect.flatMap(
          Effect.forEach(
            (market) =>
              look(market).pipe(
                Effect.catchCause((cause) =>
                  Effect.logError(`Looking after ${what}`, cause),
                ),
                Effect.annotateLogs({ market: market.name }),
              ),
            // Nobody waits for the slow systems of another market.
            { concurrency: 'unbounded', discard: true },
          ),
        ),
        Effect.withSpan(`lookAfterMarkets ${what}`),
        Effect.schedule(Schedule.spaced(every)),
        Effect.forkScoped,
      );
    }),
  );
