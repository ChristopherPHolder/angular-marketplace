/** Such as tickets from 20 to 40 euros. `amount` is the lowest price, so sorting and filters use it. */
export interface PriceRange {
  readonly amount: number;
  /** The highest price. Left out when nobody knows, as for work paid by the hour. */
  readonly to?: number;
  readonly currency: string;
}

export function readPriceRange(value: unknown): PriceRange | undefined {
  const { amount, to, currency } = partsOf(value);
  const lowest = amountIn(amount);
  const highest = amountIn(to);
  const code = currencyIn(currency);
  if (lowest === undefined || !code) return undefined;
  if (highest === undefined) return { amount: lowest, currency: code };
  return {
    amount: Math.min(lowest, highest),
    to: Math.max(lowest, highest),
    currency: code,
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
