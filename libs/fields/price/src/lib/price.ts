import { Money } from '@marketplace/toolkit/money';

export interface Price extends Money {
  /** What it cost before, when it is on sale. */
  readonly was?: number;
}

export function readPrice(value: unknown): Price | undefined {
  const { amount, currency, was } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  if (price === undefined || !code) return undefined;
  const before = amountIn(was);
  // A higher price than before isn't a sale.
  return before !== undefined && before > price
    ? { amount: price, currency: code, was: before }
    : { amount: price, currency: code };
}

/** How much less it is, in whole percent. */
export function discountOf({ amount, was }: Price): number {
  return was ? Math.floor((1 - amount / was) * 100) : 0;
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
