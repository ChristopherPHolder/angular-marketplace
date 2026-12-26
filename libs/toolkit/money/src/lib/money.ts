export interface Money {
  /** In whole units with decimals, such as 12.5 euros. */
  readonly amount: number;
  /** ISO 4217, such as `EUR`. */
  readonly currency: string;
}

/** Leaves out the cents when there are none. */
export function formatMoney(
  { amount, currency }: Money,
  language = 'en',
  /** `narrow` is only `$`, for where the currency is said next to it. */
  symbol: 'usual' | 'narrow' = 'usual',
): string {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
    currencyDisplay: symbol === 'narrow' ? 'narrowSymbol' : 'symbol',
    trailingZeroDisplay: 'stripIfInteger',
  }).format(amount);
}

/** Adds up prices. They must all be in the same currency. */
export function sumMoney(prices: readonly Money[], currency: string): Money {
  const cents = prices.reduce((sum, price) => {
    if (price.currency !== currency) {
      throw new Error(`Can't add ${price.currency} to ${currency}`);
    }
    return sum + Math.round(price.amount * 100);
  }, 0);
  return { amount: cents / 100, currency };
}

export function percentageOf(
  { amount, currency }: Money,
  percentage: number,
): Money {
  return { amount: Math.round(amount * percentage) / 100, currency };
}

/** People like round numbers, and a round number is easier to agree on. */
export function friendlyAmount(amount: number): number {
  if (amount < 20) return Math.round(amount * 2) / 2;
  if (amount < 200) return Math.round(amount);
  if (amount < 2000) return Math.round(amount / 5) * 5;
  return Math.round(amount / 50) * 50;
}
