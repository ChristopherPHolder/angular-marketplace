import type { Money } from '@marketplace/toolkit/money';
import type { Payout } from './payout';
import type { PayoutStatus } from './payout-options';

/** What to call one, in a list or a page title. */
export function payoutTitle(payout: Payout): string {
  return payout.reference;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PayoutStatus, readonly PayoutStatus[]>> = {
  scheduled: ['sent', 'held', 'cancelled'],
  held: ['scheduled', 'cancelled'],
  sent: ['paid', 'failed'],
  paid: [],
  failed: ['scheduled'],
  cancelled: [],
};

const OPEN: readonly PayoutStatus[] = ['scheduled', 'held', 'sent', 'failed'];

export function nextPayoutStatuses({
  status,
}: Pick<Payout, 'status'>): readonly PayoutStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPayoutBecome(
  { status }: Pick<Payout, 'status'>,
  next: PayoutStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPayoutOpen({ status }: Pick<Payout, 'status'>): boolean {
  return OPEN.includes(status);
}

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
