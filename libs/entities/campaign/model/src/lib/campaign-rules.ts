import type { Campaign } from './campaign';

/** In percent of the times it was shown. */
export function clickRate({
  impressions = 0,
  clicks = 0,
}: Pick<Campaign, 'impressions' | 'clicks'>): number {
  return impressions > 0 ? Math.round((clicks / impressions) * 1000) / 10 : 0;
}

/** In percent, never more than all of it. */
export function budgetUsed({
  budget,
  spent,
}: Pick<Campaign, 'budget' | 'spent'>): number {
  return budget && spent && budget.amount > 0
    ? Math.min(100, Math.round((spent.amount / budget.amount) * 100))
    : 0;
}
