/** What a market can choose about this widget. */
export interface NoisiestRuleOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NOISIEST_RULE_DEFAULTS: NoisiestRuleOptions = {
  title: 'Noisiest rules',
  count: 3,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNoisiestRuleOptions(
  options: Partial<NoisiestRuleOptions> = {},
): NoisiestRuleOptions {
  const chosen = { ...NOISIEST_RULE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
