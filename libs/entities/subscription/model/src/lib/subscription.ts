import type { Money } from '@marketplace/toolkit/money';
import type {
  SubscriptionPeriod,
  SubscriptionStatus,
} from './subscription-options';

/** One subscription, whichever source it comes from. */
export interface Subscription {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SubscriptionStatus;
  readonly planId: string;
  readonly planName: string;
  readonly userId: string;
  readonly userName: string;
  readonly price: Money;
  readonly period: SubscriptionPeriod;
  readonly quantity: number;
  readonly nextAt: string;
  readonly startedAt: string;
  readonly payments: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SubscriptionDraft = Omit<
  Subscription,
  'id' | 'planName' | 'userName' | 'startedAt' | 'payments' | 'status'
> & {
  /** Without it, a new one starts as `trial`. */
  readonly status?: SubscriptionStatus;
};
