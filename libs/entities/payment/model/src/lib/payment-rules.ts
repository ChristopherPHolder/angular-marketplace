import type { Money } from '@marketplace/toolkit/money';
import type { Payment } from './payment';
import type { PaymentStatus } from './payment-options';

/** What to call one, in a list or a page title. */
export function paymentTitle(payment: Payment): string {
  return payment.reference;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PaymentStatus, readonly PaymentStatus[]>> = {
  pending: ['authorized', 'paid', 'failed', 'cancelled'],
  authorized: ['paid', 'cancelled'],
  paid: ['partly-refunded', 'refunded', 'disputed'],
  'partly-refunded': ['refunded'],
  refunded: [],
  disputed: ['paid', 'refunded'],
  failed: ['pending'],
  cancelled: [],
};

const OPEN: readonly PaymentStatus[] = ['pending', 'authorized', 'disputed'];

export function nextPaymentStatuses({
  status,
}: Pick<Payment, 'status'>): readonly PaymentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPaymentBecome(
  { status }: Pick<Payment, 'status'>,
  next: PaymentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPaymentOpen({ status }: Pick<Payment, 'status'>): boolean {
  return OPEN.includes(status);
}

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
