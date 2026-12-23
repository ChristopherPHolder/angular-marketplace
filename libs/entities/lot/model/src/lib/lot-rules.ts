import type { Money } from '@marketplace/toolkit/money';
import type { Lot } from './lot';
import type { LotStatus } from './lot-options';

/** What to call one, in a list or a page title. */
export function lotTitle(lot: Lot): string {
  return lot.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<LotStatus, readonly LotStatus[]>> = {
  draft: ['open', 'withdrawn'],
  open: ['sold', 'unsold', 'withdrawn'],
  sold: ['settled'],
  settled: [],
  unsold: ['open'],
  withdrawn: [],
};

const OPEN: readonly LotStatus[] = ['draft', 'open', 'sold', 'unsold'];

export function nextLotStatuses({
  status,
}: Pick<Lot, 'status'>): readonly LotStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canLotBecome(
  { status }: Pick<Lot, 'status'>,
  next: LotStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isLotOpen({ status }: Pick<Lot, 'status'>): boolean {
  return OPEN.includes(status);
}

/** The least somebody can bid now: a step of about a twentieth above the highest. */
export function nextLotBid({
  highest,
  startingPrice,
}: Pick<Lot, 'highest' | 'startingPrice'>): Money {
  if (!highest) return startingPrice;
  return {
    ...highest,
    amount: highest.amount + Math.max(1, Math.round(highest.amount / 20)),
  };
}

export function lotProblem({
  status,
  highest,
  reserve,
}: Lot): string | undefined {
  if (status !== 'sold') return undefined;
  if (!highest) return 'Nobody bid on it';
  if (reserve && highest.amount < reserve.amount)
    return 'The bid is below the lowest price';
  return undefined;
}
