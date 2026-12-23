/** What a market can choose about this widget. */
export interface OverstockOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERSTOCK_DEFAULTS: OverstockOptions = {
  title: 'Overstock',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverstockOptions(
  options: Partial<OverstockOptions> = {},
): OverstockOptions {
  const chosen = { ...OVERSTOCK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
