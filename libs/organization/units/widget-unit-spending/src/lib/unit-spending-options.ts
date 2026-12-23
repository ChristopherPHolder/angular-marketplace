/** What a market can choose about this widget. */
export interface UnitSpendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNIT_SPENDING_DEFAULTS: UnitSpendingOptions = {
  title: 'Units by industry',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnitSpendingOptions(
  options: Partial<UnitSpendingOptions> = {},
): UnitSpendingOptions {
  const chosen = { ...UNIT_SPENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
