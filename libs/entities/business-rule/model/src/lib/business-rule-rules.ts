import type { BusinessRule } from './business-rule';
import type { BusinessRuleStatus } from './business-rule-options';

/** What to call one, in a list or a page title. */
export function businessRuleTitle(businessRule: BusinessRule): string {
  return businessRule.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<BusinessRuleStatus, readonly BusinessRuleStatus[]>
> = {
  draft: ['testing', 'off'],
  testing: ['live', 'draft', 'off'],
  live: ['off'],
  off: ['testing'],
};

const OPEN: readonly BusinessRuleStatus[] = ['draft', 'testing'];

export function nextBusinessRuleStatuses({
  status,
}: Pick<BusinessRule, 'status'>): readonly BusinessRuleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBusinessRuleBecome(
  { status }: Pick<BusinessRule, 'status'>,
  next: BusinessRuleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBusinessRuleOpen({
  status,
}: Pick<BusinessRule, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function businessRuleProblem({
  condition,
  outcome,
}: Pick<BusinessRule, 'condition' | 'outcome'>): string | undefined {
  return !condition.trim() || !outcome.trim()
    ? 'Say when it applies and what happens then'
    : undefined;
}
