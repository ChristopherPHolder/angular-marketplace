import type { Listing } from '@marketplace/entities/listing/model';
import type { MarketPrices } from './market-price';
import { NewPrice, priceByRule } from './new-price';
import { PricingRule, canRulePrice } from './pricing-rule';

export interface Simulated {
  readonly listing: Listing;
  readonly next?: NewPrice;
}

/** What a rule would do right now, before anybody switches it on. */
export interface Simulation {
  /** The largest change first. Those that stay as they are come last. */
  readonly lines: readonly Simulated[];
  readonly cheaper: number;
  readonly dearer: number;
  readonly same: number;
  /** What everything together costs now, and then. */
  readonly before: number;
  readonly after: number;
}

export function simulate(
  rule: PricingRule,
  listings: readonly Listing[],
  market: MarketPrices,
  now: Date,
): Simulation {
  const lines = listings
    .filter((listing) => canRulePrice(rule, listing))
    .map((listing) => ({
      listing,
      next: priceByRule(rule, listing, market[listing.categoryId], now),
    }))
    .toSorted((one, other) => changeOf(other) - changeOf(one));
  const count = (is: (change: number) => boolean) =>
    lines.filter(({ listing, next }) =>
      is((next?.amount ?? listing.price.amount) - listing.price.amount),
    ).length;
  const sum = (of: (line: Simulated) => number) =>
    Math.round(lines.reduce((all, line) => all + of(line), 0) * 100) / 100;
  return {
    lines,
    cheaper: count((change) => change < 0),
    dearer: count((change) => change > 0),
    same: count((change) => change === 0),
    before: sum(({ listing }) => listing.price.amount),
    after: sum(({ listing, next }) => next?.amount ?? listing.price.amount),
  };
}

const changeOf = ({ listing, next }: Simulated) =>
  next ? Math.abs(1 - next.amount / listing.price.amount) : -1;

/** What one thing will cost week by week, if nobody buys it and others stay put. */
export function priceOverTime(
  rule: PricingRule,
  listing: Listing,
  market: MarketPrices,
  { now, weeks }: { readonly now: Date; readonly weeks: number },
): readonly { readonly week: number; readonly amount: number }[] {
  const prices: { week: number; amount: number }[] = [];
  let current = listing;
  for (let week = 0; week <= weeks; week++) {
    const then = new Date(now.getTime() + week * 7 * 86_400_000);
    const next = priceByRule(rule, current, market[listing.categoryId], then);
    if (next)
      current = {
        ...current,
        price: { ...current.price, amount: next.amount },
        previousPrice: {
          ...current.price,
          amount: Math.max(
            current.price.amount,
            current.previousPrice?.amount ?? 0,
          ),
        },
      };
    prices.push({ week, amount: current.price.amount });
  }
  return prices;
}
