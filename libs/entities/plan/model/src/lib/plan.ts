import type { Money } from '@marketplace/toolkit/money';
import type { PlanPeriod, PlanStatus } from './plan-options';

/** One plan, whichever source it comes from. */
export interface Plan {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PlanStatus;
  readonly name: string;
  readonly summary?: string;
  readonly price: Money;
  readonly period: PlanPeriod;
  readonly features: readonly string[];
  /** In days. */
  readonly trialDays: number;
  readonly subscribers: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PlanDraft = Omit<Plan, 'id' | 'subscribers' | 'status'> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: PlanStatus;
};
