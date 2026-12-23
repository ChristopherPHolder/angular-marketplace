import type { RateCard } from './rate-card';
import type { RateCardStatus } from './rate-card-options';

/** What to call one, in a list or a page title. */
export function rateCardTitle(rateCard: RateCard): string {
  return rateCard.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RateCardStatus, readonly RateCardStatus[]>> = {
  draft: ['active', 'retired'],
  active: ['retired'],
  retired: [],
};

const OPEN: readonly RateCardStatus[] = ['draft'];

export function nextRateCardStatuses({
  status,
}: Pick<RateCard, 'status'>): readonly RateCardStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRateCardBecome(
  { status }: Pick<RateCard, 'status'>,
  next: RateCardStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRateCardOpen({ status }: Pick<RateCard, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function rateCardProblem({
  base,
}: Pick<RateCard, 'base'>): string | undefined {
  return base.amount <= 0 ? 'A parcel costs something' : undefined;
}
