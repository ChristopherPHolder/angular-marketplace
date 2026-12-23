/** What a market can choose about this widget. */
export interface RuleReachOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULE_REACH_DEFAULTS: RuleReachOptions = {
  title: 'Reach of the rules',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRuleReachOptions(
  options: Partial<RuleReachOptions> = {},
): RuleReachOptions {
  return { ...RULE_REACH_DEFAULTS, ...options };
}
