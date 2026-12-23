/** What a market can choose about this widget. */
export interface RuleOwnersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULE_OWNERS_DEFAULTS: RuleOwnersOptions = {
  title: 'Markets and their owners',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRuleOwnersOptions(
  options: Partial<RuleOwnersOptions> = {},
): RuleOwnersOptions {
  const chosen = { ...RULE_OWNERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
