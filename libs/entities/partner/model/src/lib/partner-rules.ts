import type { Money } from '@marketplace/toolkit/money';
import type { Partner } from './partner';

/** Earned, and not paid yet. Not everybody who looks is told. */
export function owedTo({
  earned,
  paid,
}: Pick<Partner, 'earned' | 'paid'>): Money | undefined {
  if (!earned || !paid) return undefined;
  return {
    ...earned,
    amount: Math.max(0, Math.round((earned.amount - paid.amount) * 100) / 100),
  };
}

export function partnerProblem({ commission }: Partner): string | undefined {
  return commission !== undefined && (commission < 0 || commission > 50)
    ? 'A share is between 0 and 50 percent'
    : undefined;
}
