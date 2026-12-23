/** What a market can choose about this widget. */
export interface RulesChangingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULES_CHANGING_DEFAULTS: RulesChangingOptions = {
  title: 'Rules changing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRulesChangingOptions(
  options: Partial<RulesChangingOptions> = {},
): RulesChangingOptions {
  const chosen = { ...RULES_CHANGING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
