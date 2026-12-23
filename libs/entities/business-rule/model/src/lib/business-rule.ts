import type {
  BusinessRuleArea,
  BusinessRuleStatus,
} from './business-rule-options';

/** One rule, whichever source it comes from. */
export interface BusinessRule {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BusinessRuleStatus;
  readonly name: string;
  readonly area: BusinessRuleArea;
  readonly condition: string;
  readonly outcome: string;
  readonly priority: number;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly validFrom?: string;
  readonly matches: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BusinessRuleDraft = Omit<
  BusinessRule,
  'id' | 'ownerName' | 'matches' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: BusinessRuleStatus;
};
