import type { Money } from '@marketplace/toolkit/money';
import type {
  ApprovalRuleStatus,
  ApprovalRuleSubject,
} from './approval-rule-options';

/** One approval rule, whichever source it comes from. */
export interface ApprovalRule {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ApprovalRuleStatus;
  readonly name: string;
  readonly subject: ApprovalRuleSubject;
  readonly threshold: Money;
  readonly approverId: string;
  readonly approverName: string;
  readonly backupId?: string;
  readonly backupName?: string;
  readonly companyId?: string;
  readonly companyName?: string;
  readonly steps: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ApprovalRuleDraft = Omit<
  ApprovalRule,
  'id' | 'approverName' | 'backupName' | 'companyName' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ApprovalRuleStatus;
};
