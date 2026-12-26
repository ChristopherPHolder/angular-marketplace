import { Money, percentageOf } from '@marketplace/toolkit/money';
import type { Promotion } from './promotion';

/** Where it stands at this moment: a planned one starts by itself, and every one ends. */
export function currentPromotion(
  promotion: Promotion,
  now = new Date(),
): Promotion {
  const { status, startsAt, endsAt } = promotion;
  // A draft waits for whoever writes it.
  if (status === 'draft' || status === 'ended') return promotion;
  if (Date.parse(endsAt) < now.getTime())
    return { ...promotion, status: 'ended' };
  return status === 'planned' && Date.parse(startsAt) <= now.getTime()
    ? { ...promotion, status: 'active' }
    : promotion;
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
  { percentage, amount }: Pick<Promotion, 'percentage' | 'amount'>,
  total: Money,
): Money {
  const saved = percentage
    ? percentageOf(total, percentage).amount
    : (amount?.amount ?? 0);
  return { amount: Math.min(saved, total.amount), currency: total.currency };
}
