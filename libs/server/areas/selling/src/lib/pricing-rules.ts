import { Context, DateTime, Effect, Layer } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import { SourceError } from '@marketplace/core/sources/util';
import { Unavailable } from '@marketplace/server/http';
import {
  AreaMarket,
  keptForEachMarket,
  lookAfterMarkets,
} from '@marketplace/server/plugins';
import { Visitor, can } from '@marketplace/server/session';
import {
  PricingRule,
  marketPrices,
  priceByRules,
  priceChange,
} from '@marketplace/selling/repricing/util';

export const MANAGE_PRICES = 'selling.repricing.manage';

interface RulesOfShop {
  readonly rules: readonly PricingRule[];
  /** Who changed them last. Prices change in their name. */
  readonly personId: string;
}

/** What each shop set up, and it stays so after a restart. */
export class PricingRules extends Context.Service<
  PricingRules,
  {
    readonly of: (
      market: AreaMarket,
      sellerId: string,
    ) => Effect.Effect<readonly PricingRule[]>;
    readonly keep: (
      market: AreaMarket,
      sellerId: string,
      kept: RulesOfShop,
    ) => Effect.Effect<void>;
    /**
     * What every shop of a market set up is done now, one shop after the other.
     *
     * @returns how many prices are different now
     */
    readonly applyAll: (
      market: AreaMarket,
    ) => Effect.Effect<number, SourceError | Unavailable>;
  }
>()('marketplace/server/areas/selling/PricingRules') {
  static readonly layer = Layer.effect(
    PricingRules,
    Effect.gen(function* () {
      const shopsIn = yield* keptForEachMarket<RulesOfShop>(
        'selling/pricing-rules',
      );
      return PricingRules.of({
        of: (market, sellerId) =>
          Effect.map(
            shopsIn(market),
            (shops) => shops.get(sellerId)?.rules ?? [],
          ),
        keep: (market, sellerId, kept) =>
          Effect.map(
            shopsIn(market),
            (shops) => void shops.set(sellerId, kept),
          ),
        applyAll: Effect.fn('PricingRules.applyAll')(function* (market) {
          let changed = 0;
          const shops = yield* shopsIn(market);
          for (const [sellerId, { rules, personId }] of shops.entries()) {
            if (!rules.some(({ active }) => active)) continue;
            const person = yield* market.people.find(personId);
            // They left, or somebody else decides about prices by now.
            if (
              person?.sellerId !== sellerId ||
              !can({ user: person }, MANAGE_PRICES)
            )
              continue;
            const by = { user: person, sellerId };
            changed += yield* applyRules(market, rules, by);
          }
          return changed;
        }),
      });
    }),
  );
}

export const applyPricingRules = Layer.unwrap(
  Effect.map(PricingRules, ({ applyAll }) =>
    lookAfterMarkets({
      every: '1 hour',
      what: 'pricing rules',
      look: applyAll,
    }),
  ),
);

const applyRules = Effect.fnUntraced(function* (
  market: AreaMarket,
  rules: readonly PricingRule[],
  by: Visitor & { readonly sellerId: string },
) {
  const listings = yield* liveListings(market, by.sellerId);
  const prices = yield* pricesOfOthers(market, listings, by.sellerId);
  const now = yield* DateTime.nowAsDate;
  let changed = 0;
  for (const listing of listings) {
    const next = priceByRules(rules, listing, prices, now);
    if (!next) continue;
    yield* market.data.change(
      'listing',
      listing.id,
      { ...priceChange(listing, next.amount) },
      by,
    );
    changed++;
  }
  return changed;
});

export const liveListings = ({ data }: AreaMarket, sellerId: string) =>
  Effect.map(
    data.all('listing', { filters: { sellerId, status: 'live' } }),
    (found) => found as unknown as readonly Listing[],
  );

/** For the categories somebody sells in, and no others. */
export const pricesOfOthers = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  mine: readonly Pick<Listing, 'categoryId'>[],
  sellerId: string,
) {
  const categories = new Set(mine.map(({ categoryId }) => categoryId));
  const others = yield* Effect.forEach(
    categories,
    (categoryId) =>
      data.all('listing', { filters: { categoryId, status: 'live' } }),
    { concurrency: 'unbounded' },
  );
  return marketPrices(others.flat() as unknown as readonly Listing[], sellerId);
});
