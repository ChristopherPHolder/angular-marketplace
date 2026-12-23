import { Money, percentageOf } from '@marketplace/toolkit/money';
import type { Promotion } from './promotion';
import type { PromotionStatus } from './promotion-options';

/** What to call one, in a list or a page title. */
export function promotionTitle(promotion: Promotion): string {
  return promotion.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PromotionStatus, readonly PromotionStatus[]>> = {
  draft: ['planned', 'active'],
  planned: ['active', 'ended'],
  active: ['paused', 'ended'],
  paused: ['active', 'ended'],
  ended: [],
};

const OPEN: readonly PromotionStatus[] = [
  'draft',
  'planned',
  'active',
  'paused',
];

export function nextPromotionStatuses({
  status,
}: Pick<Promotion, 'status'>): readonly PromotionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPromotionBecome(
  { status }: Pick<Promotion, 'status'>,
  next: PromotionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPromotionOpen({
  status,
}: Pick<Promotion, 'status'>): boolean {
  return OPEN.includes(status);
}

export function canUsePromotion(
  promotion: Promotion,
  total: Money,
  now = new Date(),
): boolean {
  const { status, startsAt, endsAt, minimum, limit, used } = promotion;
  return (
    status === 'active' &&
    Date.parse(startsAt) <= now.getTime() &&
    now.getTime() <= Date.parse(endsAt) &&
    total.amount >= (minimum?.amount ?? 0) &&
    (limit === undefined || used < limit)
  );
}

/** What it takes off. Never more than there is to pay. */
export function savingsWith(
  { percentage, amount }: Promotion,
  total: Money,
): Money {
  const saved = percentage
    ? percentageOf(total, percentage).amount
    : (amount?.amount ?? 0);
  return { amount: Math.min(saved, total.amount), currency: total.currency };
}
