import type { Money } from '@marketplace/toolkit/money';
import type { Payout } from './payout';

/** What is left after fees. */
export function payoutAmount({
  gross,
  fees,
}: Pick<Payout, 'gross' | 'fees'>): Money {
  return {
    amount: Math.round((gross.amount - fees.amount) * 100) / 100,
    currency: gross.currency,
  };
}

/** In percent of the sales. */
export function feeShare({
  gross,
  fees,
}: Pick<Payout, 'gross' | 'fees'>): number {
  return gross.amount > 0
    ? Math.round((fees.amount / gross.amount) * 1000) / 10
    : 0;
}
