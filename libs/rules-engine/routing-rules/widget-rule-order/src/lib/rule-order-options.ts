/** What a market can choose about this widget. */
export interface RuleOrderOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULE_ORDER_DEFAULTS: RuleOrderOptions = {
  title: 'Order of the rules',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRuleOrderOptions(
  options: Partial<RuleOrderOptions> = {},
): RuleOrderOptions {
  const chosen = { ...RULE_ORDER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
