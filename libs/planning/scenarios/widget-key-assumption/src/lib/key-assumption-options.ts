/** What a market can choose about this widget. */
export interface KeyAssumptionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const KEY_ASSUMPTION_DEFAULTS: KeyAssumptionOptions = {
  title: 'Assumptions under test',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readKeyAssumptionOptions(
  options: Partial<KeyAssumptionOptions> = {},
): KeyAssumptionOptions {
  const chosen = { ...KEY_ASSUMPTION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
