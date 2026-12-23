/** What a market can choose about this widget. */
export interface ClashingRulesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLASHING_RULES_DEFAULTS: ClashingRulesOptions = {
  title: 'Where rules meet',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClashingRulesOptions(
  options: Partial<ClashingRulesOptions> = {},
): ClashingRulesOptions {
  const chosen = { ...CLASHING_RULES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
