import { Context, Effect, Layer, Scope } from 'effect';
import { Body, Refusal } from '@marketplace/server/http';
import { AreaMarket, MarketChange, MarketWish } from './area-market';

export interface HearOptions {
  /**
   * Whoever made the change waits for it, because what follows can't wait: the
   * next one must not find what was just sold.
   */
  readonly atOnce?: boolean;
}

/** Hears about every change in every market. */
export class MarketChanges extends Context.Service<
  MarketChanges,
  {
    readonly listen: (
      hear: (
        change: MarketChange,
        market: AreaMarket,
      ) => Effect.Effect<unknown, unknown>,
      options?: HearOptions,
    ) => Effect.Effect<void, never, Scope.Scope>;
  }
>()('marketplace/server/plugins/MarketChanges') {}

/**
 * Hears about every change in every market, after it was stored. Usually nobody
 * waits for the listener, and nothing breaks when it fails. What it changes itself
 * is heard as well, so it needs an end: after a few in a row nobody hears it.
 */
export const onChanges = <E, R>(
  hear: (
    change: MarketChange,
    market: AreaMarket,
  ) => Effect.Effect<unknown, E, R>,
  options?: HearOptions,
): Layer.Layer<never, never, MarketChanges | Exclude<R, Scope.Scope>> =>
  Layer.effectDiscard(
    Effect.gen(function* () {
      const changes = yield* MarketChanges;
      const context = yield* Effect.context<R>();
      yield* changes.listen(
        (change, market) =>
          Effect.provideContext(hear(change, market), context),
        options,
      );
    }),
  );

/** Fails to refuse. Answers what is stored instead, or nothing to leave it as it is. */
export type CheckWish = (
  wish: MarketWish,
  market: AreaMarket,
) => Effect.Effect<Body | undefined | void, Refusal>;

/** Who else has a say before something is stored. */
export class WishChecks extends Context.Service<
  WishChecks,
  { readonly add: (kind: string, check: CheckWish) => Effect.Effect<void> }
>()('marketplace/server/plugins/WishChecks') {}

/**
 * Has a say before somebody makes, changes or removes something of this kind on
 * a page, for rules that depend on the market or on what is in it. Who may
 * touch it at all was checked before. Areas themselves aren't asked.
 */
export const beforeChanges = (
  kind: string,
  check: CheckWish,
): Layer.Layer<never, never, WishChecks> =>
  Layer.effectDiscard(
    Effect.flatMap(WishChecks, (checks) => checks.add(kind, check)),
  );
