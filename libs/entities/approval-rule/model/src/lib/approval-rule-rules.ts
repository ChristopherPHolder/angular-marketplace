import type { ApprovalRule } from './approval-rule';

/** Why it can't be like this. */
export function approvalRuleProblem({
  approverId,
  backupId,
}: Pick<ApprovalRule, 'approverId' | 'backupId'>): string | undefined {
  return backupId === approverId ? 'Somebody else has to stand in' : undefined;
}
