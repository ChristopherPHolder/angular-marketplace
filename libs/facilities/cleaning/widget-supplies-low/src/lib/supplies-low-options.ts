/** What a market can choose about this widget. */
export interface SuppliesLowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUPPLIES_LOW_DEFAULTS: SuppliesLowOptions = {
  title: 'Cleaning plans',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSuppliesLowOptions(
  options: Partial<SuppliesLowOptions> = {},
): SuppliesLowOptions {
  const chosen = { ...SUPPLIES_LOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
