import type { ApprovalRule } from './approval-rule';
import {
  APPROVAL_RULE_STATUSES,
  APPROVAL_RULE_SUBJECT_OPTIONS,
} from './approval-rule-options';
import { money, number, object, oneOf, text } from './readers';

const read = object<ApprovalRule>(
  {
    id: text,
    status: oneOf(APPROVAL_RULE_STATUSES),
    name: text,
    subject: oneOf(APPROVAL_RULE_SUBJECT_OPTIONS),
    threshold: money,
    approverId: text,
    approverName: text,
    steps: number,
  },
  {
    backupId: text,
    backupName: text,
    companyId: text,
    companyName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readApprovalRule(value: unknown): ApprovalRule | undefined {
  return read(value);
}
