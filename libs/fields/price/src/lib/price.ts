import { Money } from '@marketplace/toolkit/money';

export interface Price extends Money {
  /** What it cost before, when it is on sale. */
  readonly was?: number;
  /** The highest price, when `amount` is only the lowest one. */
  readonly to?: number;
  /** What it is for when it isn't for the whole: `month`, `100 g` or `piece`. */
  readonly per?: string;
}

/** What a market decides about one of its prices. */
export interface PriceOptions {
  /** Such as tickets from 20 to 40 euros. */
  readonly isRange: boolean;
  /** What sellers can name a price for, such as `month` or `kg`. Without any, it is for the whole. */
  readonly per: readonly string[];
}

/** How often each period fits into a year. Weeks and days are averages. */
const PER_YEAR: Readonly<Record<string, number>> = {
  day: 365,
  week: 52,
  month: 12,
  quarter: 4,
  year: 1,
};

/** Small amounts, and how many of them make the one people compare by. */
const LARGER: Readonly<Record<string, readonly [string, number]>> = {
  '100 g': ['kg', 10],
  '100 ml': ['l', 10],
};

/** @param settings what the market wrote down for the attribute */
export function readPriceOptions(settings: unknown): PriceOptions {
  const { range, per } = partsOf(settings);
  return {
    isRange: range === true,
    per: Array.isArray(per)
      ? per.filter((one) => typeof one === 'string' && !!one.trim())
      : [],
  };
}

export function readPrice(value: unknown): Price | undefined {
  const { amount, currency, was, to, per } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  if (price === undefined || !code) return undefined;
  const before = amountIn(was);
  const highest = amountIn(to);
  const what = textIn(per);
  return {
    amount: Math.min(price, highest ?? price),
    currency: code,
    ...(highest !== undefined && { to: Math.max(price, highest) }),
    // A higher price than before isn't a sale.
    ...(before !== undefined && before > price && { was: before }),
    ...(what && { per: what }),
  };
}

/** How much less it is, in whole percent. */
export function discountOf({ amount, was }: Price): number {
  return was ? Math.floor((1 - amount / was) * 100) : 0;
}

export function isPeriod(per = ''): boolean {
  return per in PER_YEAR;
}

/** All by the month, the kilogram or the liter: €30 a week is more than €100 a month. */
export function comparable(price: Price): Price {
  const { per = '' } = price;
  if (isPeriod(per)) return times(price, PER_YEAR[per] / 12, 'month');
  const [larger, count] = LARGER[per] ?? [];
  return larger && count ? times(price, count, larger) : price;
}

/** What it comes to in a year, for what is paid more often. */
export function yearly(price: Price): Price | undefined {
  const { per = '' } = price;
  return isPeriod(per) && per !== 'year'
    ? times(price, PER_YEAR[per], 'year')
    : undefined;
}

/** That many of it, rounded to cents. */
function times(price: Price, count: number, per: string): Price {
  const cents = (amount: number) => Math.round(amount * count * 100) / 100;
  return {
    amount: cents(price.amount),
    currency: price.currency,
    ...(price.to !== undefined && { to: cents(price.to) }),
    per,
  };
}

/** Three letters. Anything else makes `Intl` throw. */
function currencyIn(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Z]{3}$/.test(value)
    ? value
    : undefined;
}

function amountIn(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
