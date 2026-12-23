import { Payment } from '@marketplace/entities/payment/model';
import { Money } from '@marketplace/toolkit/money';
import { Connections } from './connections';
import { RiskScore } from './fraud-rules';

/** `fine` until something new happens. */
export type FraudCaseStatus = 'open' | 'watched' | 'fine' | 'blocked';

export const FRAUD_CASE_STATUSES = [
  { value: 'open', label: 'Needs a look', tone: 'warning' },
  { value: 'watched', label: 'Watched', tone: 'primary' },
  { value: 'fine', label: 'Fine', tone: 'success' },
  { value: 'blocked', label: 'Blocked', tone: 'danger' },
] as const;

/** One account whose payments our rules found. Its worst payment decides the score. */
export interface FraudCase extends RiskScore {
  /** Of the account. */
  readonly id: string;
  readonly name: string;
  readonly status: FraudCaseStatus;
  readonly verified: boolean;
  readonly joinedAt: string;
  /** What we can still stop or have to give back. */
  readonly atStake: Money;
  readonly lastPaymentAt: string;
  readonly handledById?: string;
  readonly handledByName?: string;
}

export interface ScoredPayment extends RiskScore {
  readonly payment: Payment;
}

/** A case with everything somebody needs to decide. */
export interface FraudFile extends FraudCase {
  readonly email?: string;
  readonly city?: string;
  /** The newest first. */
  readonly payments: readonly ScoredPayment[];
  readonly connections: Connections;
  /** What somebody decided before, and why. */
  readonly decided?: FraudDecision & {
    readonly byName: string;
    readonly at: string;
  };
}

export type FraudVerdict = 'fine' | 'watch' | 'block';

export interface FraudDecision {
  readonly verdict: FraudVerdict;
  /** For the others who look at it later. */
  readonly reason: string;
}

/** Which rows of the list a verdict moves a case to. */
export const STATUS_AFTER: Readonly<Record<FraudVerdict, FraudCaseStatus>> = {
  fine: 'fine',
  watch: 'watched',
  block: 'blocked',
};
