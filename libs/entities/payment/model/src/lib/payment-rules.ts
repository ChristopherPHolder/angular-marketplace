import type { Money } from '@marketplace/toolkit/money';
import type { Payment } from './payment';

/** What can still go back. Nothing before it was paid. */
export function refundableAmount({ status, amount, refunded }: Payment): Money {
  const canRefund =
    status === 'paid' || status === 'partly-refunded' || status === 'disputed';
  const left = canRefund ? amount.amount - (refunded?.amount ?? 0) : 0;
  return {
    amount: Math.max(0, Math.round(left * 100) / 100),
    currency: amount.currency,
  };
}

/** Somebody should look at it before anything is sent. */
export function isPaymentRisky({ risk }: Pick<Payment, 'risk'>): boolean {
  return risk >= 70;
}
