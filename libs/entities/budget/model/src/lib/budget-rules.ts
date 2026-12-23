import type { Money } from '@marketplace/toolkit/money';
import type { Budget } from './budget';
import type { BudgetStatus } from './budget-options';

/** What to call one, in a list or a page title. */
export function budgetTitle(budget: Budget): string {
  return budget.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<BudgetStatus, readonly BudgetStatus[]>> = {
  planned: ['active', 'archived'],
  active: ['closed'],
  closed: ['archived'],
  archived: [],
};

const OPEN: readonly BudgetStatus[] = ['planned'];

export function nextBudgetStatuses({
  status,
}: Pick<Budget, 'status'>): readonly BudgetStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBudgetBecome(
  { status }: Pick<Budget, 'status'>,
  next: BudgetStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBudgetOpen({ status }: Pick<Budget, 'status'>): boolean {
  return OPEN.includes(status);
}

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
