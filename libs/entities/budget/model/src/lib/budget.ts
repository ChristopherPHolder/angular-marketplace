import type { Money } from '@marketplace/toolkit/money';
import type { BudgetPeriod, BudgetStatus } from './budget-options';

/** One budget, whichever source it comes from. */
export interface Budget {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BudgetStatus;
  readonly title: string;
  readonly companyId: string;
  readonly companyName: string;
  readonly team?: string;
  readonly period: BudgetPeriod;
  readonly amount: Money;
  readonly spent: Money;
  /** From 0 to 100. */
  readonly warnAt: number;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BudgetDraft = Omit<
  Budget,
  'id' | 'companyName' | 'spent' | 'ownerName' | 'status'
> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: BudgetStatus;
};
