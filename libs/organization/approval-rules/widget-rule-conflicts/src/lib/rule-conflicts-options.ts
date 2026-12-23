/** What a market can choose about this widget. */
export interface RuleConflictsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULE_CONFLICTS_DEFAULTS: RuleConflictsOptions = {
  title: 'Paused and draft rules',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRuleConflictsOptions(
  options: Partial<RuleConflictsOptions> = {},
): RuleConflictsOptions {
  const chosen = { ...RULE_CONFLICTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
