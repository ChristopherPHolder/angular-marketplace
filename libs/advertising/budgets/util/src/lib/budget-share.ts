import { Campaign } from '@marketplace/entities/campaign/model';

/** How much of its budget a campaign has used, from 0 to 100. */
export function budgetShare({
  budget,
  spent,
}: Pick<Campaign, 'budget' | 'spent'>): number | undefined {
  if (!budget?.amount) return undefined;
  return Math.min(
    100,
    Math.round(((spent?.amount ?? 0) / budget.amount) * 100),
  );
}
