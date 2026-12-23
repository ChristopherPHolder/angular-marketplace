import type { Listing } from '@marketplace/entities/listing/model';
import type { AreaMarket } from '@marketplace/server/plugins';
import type { Visitor } from '@marketplace/server/session';
import {
  MarketPrices,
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

/** In memory. A client keeps them where its sellers are. */
export class PricingRules {
  private readonly markets = new WeakMap<
    AreaMarket,
    Map<string, RulesOfShop>
  >();

  of(market: AreaMarket, sellerId: string): readonly PricingRule[] {
    return this.markets.get(market)?.get(sellerId)?.rules ?? [];
  }

  keep(market: AreaMarket, sellerId: string, kept: RulesOfShop): void {
    const shops = this.markets.get(market) ?? new Map<string, RulesOfShop>();
    this.markets.set(market, shops.set(sellerId, kept));
  }

  /** What every shop of a market set up is done now, one shop after the other. */
  async applyAll(market: AreaMarket, now = new Date()): Promise<number> {
    let changed = 0;
    for (const [sellerId, { rules, personId }] of this.markets.get(market) ??
      []) {
      if (!rules.some(({ active }) => active)) continue;
      const person = await market.people.find(personId);
      // They left, or somebody else decides about prices by now.
      if (
        person?.sellerId !== sellerId ||
        !person.permissions?.includes(MANAGE_PRICES)
      )
        continue;
      changed += await applyRules(
        market,
        rules,
        { user: person, sellerId },
        now,
      );
    }
    return changed;
  }
}

async function applyRules(
  market: AreaMarket,
  rules: readonly PricingRule[],
  by: Visitor & { readonly sellerId: string },
  now: Date,
): Promise<number> {
  const listings = (await market.data.all('listing', {
    filters: { sellerId: by.sellerId, status: 'live' },
  })) as unknown as readonly Listing[];
  const prices = await pricesOfOthers(market, listings, by.sellerId);
  let changed = 0;
  for (const listing of listings) {
    const next = priceByRules(rules, listing, prices, now);
    if (!next) continue;
    await market.data.change(
      'listing',
      listing.id,
      { ...priceChange(listing, next.amount) },
      by,
    );
    changed++;
  }
  return changed;
}

/** For the categories somebody sells in, and no others. */
export async function pricesOfOthers(
  { data }: AreaMarket,
  mine: readonly Pick<Listing, 'categoryId'>[],
  sellerId: string,
): Promise<MarketPrices> {
  const categories = [...new Set(mine.map(({ categoryId }) => categoryId))];
  const others = await Promise.all(
    categories.map((categoryId) =>
      data.all('listing', { filters: { categoryId, status: 'live' } }),
    ),
  );
  return marketPrices(others.flat() as unknown as readonly Listing[], sellerId);
}
