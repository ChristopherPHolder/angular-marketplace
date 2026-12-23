import type {
  Listing,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import type { MarketPrice, MarketPrices } from './market-price';
import { PriceEnding, PricingRule, canRulePrice } from './pricing-rule';

const WEEK = 7 * 86_400_000;

/** Why it should cost that. The text is in English, for the `text` pipe. */
export interface PriceReason {
  readonly text: string;
  readonly values?: Readonly<Record<string, number>>;
}

export interface NewPrice {
  readonly amount: number;
  readonly reason: PriceReason;
  /** The seller’s own limit held it. */
  readonly isAtLimit?: boolean;
}

/** What it takes to find a price for something. */
export type Priceable = Pick<
  Listing,
  | 'status'
  | 'saleMode'
  | 'bids'
  | 'categoryId'
  | 'price'
  | 'previousPrice'
  | 'publishedAt'
>;

/** What it cost at first. A rule never counts from its own last change. */
export function firstPrice({
  price,
  previousPrice,
}: Pick<Listing, 'price' | 'previousPrice'>): number {
  return Math.max(price.amount, previousPrice?.amount ?? 0);
}

/** What a rule makes of one listing, or nothing when it stays as it is. */
export function priceByRule(
  rule: PricingRule,
  listing: Priceable,
  market: MarketPrice | undefined,
  now: Date,
): NewPrice | undefined {
  if (!canRulePrice(rule, listing)) return undefined;
  const first = firstPrice(listing);
  const aim = aimOf(rule, listing, first, market, now);
  if (!aim) return undefined;
  const lowest = (first * rule.floor) / 100;
  const highest = (first * rule.ceiling) / 100;
  const held = Math.min(highest, Math.max(lowest, aim.amount));
  const amount = endingAt(held, rule.ending, lowest);
  if (amount === listing.price.amount) return undefined;
  return {
    amount,
    reason: aim.reason,
    ...(held !== aim.amount && { isAtLimit: true }),
  };
}

function aimOf(
  { goal, percent }: PricingRule,
  { publishedAt }: Priceable,
  first: number,
  market: MarketPrice | undefined,
  now: Date,
): { amount: number; reason: PriceReason } | undefined {
  if (goal === 'ages') {
    const weeks = Math.floor((now.getTime() - Date.parse(publishedAt)) / WEEK);
    if (weeks < 1) return undefined;
    return {
      amount: first * (1 - percent / 100) ** weeks,
      reason: { text: 'Online for weeks: {weeks}', values: { weeks } },
    };
  }
  // Without a market nobody knows what is a good price.
  if (!market) return undefined;
  const factor = {
    match: 1,
    below: 1 - percent / 100,
    above: 1 + percent / 100,
  };
  return {
    amount: market.middle * factor[goal],
    reason: {
      text: 'Compared with what others sell: {count}',
      values: { count: market.count },
    },
  };
}

/** The way it is written on a sign, but never below the lowest somebody allows. */
export function endingAt(
  amount: number,
  ending: PriceEnding,
  lowest = 0,
): number {
  if (ending === 'any') return Math.round(amount * 100) / 100;
  // Small prices keep their cents: 0.80 is not 1.
  if (amount < 5) return Math.round(amount * 100) / 100;
  const whole = Math.round(amount);
  if (ending === 'whole') return whole < lowest ? whole + 1 : whole;
  const nine = Math.max(9, Math.round((amount - 9) / 10) * 10 + 9);
  return nine < lowest ? nine + 10 : nine;
}

/** How far a price is from the others before we say something. In percent. */
const WORTH_SAYING = 12;

/**
 * What we would do without any rule. It never goes further than a fifth at
 * once, as a price that jumps looks like a mistake.
 */
export function suggestedPrice(
  listing: Priceable & Pick<Listing, 'views' | 'favorites'>,
  market: MarketPrice | undefined,
): NewPrice | undefined {
  const { status, saleMode, bids, price, views, favorites } = listing;
  if (status !== 'live' || saleMode !== 'fixed-price' || bids || !market)
    return undefined;
  const { middle } = market;
  const away = Math.round((price.amount / middle - 1) * 100);
  if (away >= WORTH_SAYING)
    return {
      amount: endingAt(Math.max(middle * 1.03, price.amount * 0.8), 'whole'),
      reason: {
        text: 'Costs {percent} percent more than similar things',
        values: { percent: away },
      },
    };
  // Cheap and wanted: somebody gives money away.
  if (away <= -WORTH_SAYING && favorites * 20 >= views && favorites > 2)
    return {
      amount: endingAt(Math.min(middle * 0.97, price.amount * 1.2), 'whole'),
      reason: {
        text: 'Costs {percent} percent less, and {favorites} people saved it',
        values: { percent: -away, favorites },
      },
    };
  return undefined;
}

/** What to write into a listing. What it cost before stays there to compare. */
export function priceChange(
  { price, previousPrice }: Pick<Listing, 'price' | 'previousPrice'>,
  amount: number,
): Pick<Partial<ListingDraft>, 'price' | 'previousPrice'> {
  const after = { ...price, amount };
  if (amount < price.amount)
    return {
      price: after,
      previousPrice:
        previousPrice && previousPrice.amount > price.amount
          ? previousPrice
          : price,
    };
  if (!previousPrice) return { price: after };
  // Nothing is reduced once it costs as much as before.
  return {
    price: after,
    previousPrice: previousPrice.amount > amount ? previousPrice : after,
  };
}

/** The first rule that has an opinion wins, from top to bottom. */
export function priceByRules<Item extends Priceable>(
  rules: readonly PricingRule[],
  listing: Item,
  market: MarketPrices,
  now: Date,
): (NewPrice & { readonly rule: PricingRule }) | undefined {
  const rule = rules.find((one) => one.active && canRulePrice(one, listing));
  const next =
    rule && priceByRule(rule, listing, market[listing.categoryId], now);
  return next && { ...next, rule };
}

export interface Suggested<Item = Listing> {
  readonly listing: Item;
  readonly next: NewPrice;
  readonly market: MarketPrice;
}

/** What we would change, where no rule looks after it. The largest step first. */
export function suggestionsFor(
  listings: readonly Listing[],
  market: MarketPrices,
  rules: readonly PricingRule[] = [],
): readonly Suggested[] {
  const step = ({ listing, next }: Suggested) =>
    Math.abs(1 - next.amount / listing.price.amount);
  return listings
    .filter(
      (listing) =>
        !rules.some((rule) => rule.active && canRulePrice(rule, listing)),
    )
    .flatMap((listing) => {
      const others = market[listing.categoryId];
      const next = suggestedPrice(listing, others);
      return next ? [{ listing, next, market: others }] : [];
    })
    .toSorted((one, other) => step(other) - step(one));
}
