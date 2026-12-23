/** What a market can choose about this widget. */
export interface MutedByRuleOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MUTED_BY_RULE_DEFAULTS: MutedByRuleOptions = {
  title: 'Held back messages',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMutedByRuleOptions(
  options: Partial<MutedByRuleOptions> = {},
): MutedByRuleOptions {
  const chosen = { ...MUTED_BY_RULE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
