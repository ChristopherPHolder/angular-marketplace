/** What a market can choose about this widget. */
export interface ViolationsByRuleOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIOLATIONS_BY_RULE_DEFAULTS: ViolationsByRuleOptions = {
  title: 'Rules by area',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readViolationsByRuleOptions(
  options: Partial<ViolationsByRuleOptions> = {},
): ViolationsByRuleOptions {
  const chosen = { ...VIOLATIONS_BY_RULE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
