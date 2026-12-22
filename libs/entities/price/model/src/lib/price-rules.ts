import type { Money } from '@marketplace/toolkit/money';
import type { Price } from './price';

/** What to call one, in a list or a page title. */
export function priceTitle(price: Price): string {
  return price.note;
}

/** In percent, or `undefined` when it never cost more. */
export function discountOf({
  amount,
  before,
}: Pick<Price, 'amount' | 'before'>): number | undefined {
  if (
    !before ||
    before.currency !== amount.currency ||
    before.amount <= amount.amount
  ) {
    return undefined;
  }
  return Math.round((1 - amount.amount / before.amount) * 100);
}

/** The tax that is part of it, or comes on top of it. */
export function taxIn({ amount, taxRate = 0, taxIncluded }: Price): Money {
  const share = taxIncluded ? taxRate / (100 + taxRate) : taxRate / 100;
  return {
    amount: Math.round(amount.amount * share * 100) / 100,
    currency: amount.currency,
  };
}

export function isPriceValid({ validUntil }: Price, now = new Date()): boolean {
  return validUntil === undefined || Date.parse(validUntil) >= now.getTime();
}
