import type { ApprovalRule } from './approval-rule';
import type { ApprovalRuleStatus } from './approval-rule-options';

/** What to call one, in a list or a page title. */
export function approvalRuleTitle(approvalRule: ApprovalRule): string {
  return approvalRule.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<ApprovalRuleStatus, readonly ApprovalRuleStatus[]>
> = {
  draft: ['active'],
  active: ['paused'],
  paused: ['active'],
};

const OPEN: readonly ApprovalRuleStatus[] = ['draft', 'paused'];

export function nextApprovalRuleStatuses({
  status,
}: Pick<ApprovalRule, 'status'>): readonly ApprovalRuleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canApprovalRuleBecome(
  { status }: Pick<ApprovalRule, 'status'>,
  next: ApprovalRuleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isApprovalRuleOpen({
  status,
}: Pick<ApprovalRule, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function approvalRuleProblem({
  approverId,
  backupId,
}: Pick<ApprovalRule, 'approverId' | 'backupId'>): string | undefined {
  return backupId === approverId ? 'Somebody else has to stand in' : undefined;
}
