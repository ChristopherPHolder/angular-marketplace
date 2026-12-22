import { Money } from '@marketplace/toolkit/money';

/** How often each period fits into a year. Weeks and days are averages. */
const PER_YEAR = {
  day: 365,
  week: 52,
  month: 12,
  quarter: 4,
  year: 1,
} as const;

export type Period = keyof typeof PER_YEAR;

export const PERIODS = Object.keys(PER_YEAR) as readonly Period[];

/** What somebody pays again and again, such as rent. */
export interface RecurringPrice extends Money {
  readonly every: Period;
}

export function readRecurringPrice(value: unknown): RecurringPrice | undefined {
  const { amount, currency, every } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  const period = PERIODS.find((one) => one === every);
  return price !== undefined && code && period
    ? { amount: price, currency: code, every: period }
    : undefined;
}

/** What it comes to in another period, rounded to cents. */
export function priceEvery(
  price: RecurringPrice,
  every: Period,
): RecurringPrice {
  const amount = (price.amount * PER_YEAR[price.every]) / PER_YEAR[every];
  return { ...price, amount: Math.round(amount * 100) / 100, every };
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
