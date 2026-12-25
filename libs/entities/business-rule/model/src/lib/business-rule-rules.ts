import type { BusinessRule } from './business-rule';

/** Why it can't be like this. */
export function businessRuleProblem({
  condition,
  outcome,
}: Pick<BusinessRule, 'condition' | 'outcome'>): string | undefined {
  return !condition.trim() || !outcome.trim()
    ? 'Say when it applies and what happens then'
    : undefined;
}
