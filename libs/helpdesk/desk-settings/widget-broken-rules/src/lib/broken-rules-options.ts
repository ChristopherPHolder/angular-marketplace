/** What a market can choose about this widget. */
export interface BrokenRulesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKEN_RULES_DEFAULTS: BrokenRulesOptions = {
  title: 'Rules to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokenRulesOptions(
  options: Partial<BrokenRulesOptions> = {},
): BrokenRulesOptions {
  const chosen = { ...BROKEN_RULES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
