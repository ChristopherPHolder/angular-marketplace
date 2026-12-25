import type { Money } from '@marketplace/toolkit/money';
import type { Budget } from './budget';

/** In percent. More than 100 once it is overspent. */
export function budgetUsed({
  amount,
  spent,
}: Pick<Budget, 'amount' | 'spent'>): number {
  return amount.amount ? Math.round((spent.amount / amount.amount) * 100) : 0;
}

export function budgetLeft({
  amount,
  spent,
}: Pick<Budget, 'amount' | 'spent'>): Money {
  return {
    ...amount,
    amount: Math.max(0, Math.round((amount.amount - spent.amount) * 100) / 100),
  };
}

/** Why it can't be like this. */
export function budgetProblem({
  amount,
  warnAt,
  startsAt,
  endsAt,
}: Budget): string | undefined {
  if (amount.amount <= 0) return 'A budget needs money in it';
  if (warnAt < 0 || warnAt > 100)
    return 'Warn somewhere between 0 and 100 percent';
  if (Date.parse(endsAt) < Date.parse(startsAt))
    return 'It can’t end before it starts';
  return undefined;
}
