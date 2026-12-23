/** What a market can choose about this widget. */
export interface BelowFloorOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BELOW_FLOOR_DEFAULTS: BelowFloorOptions = {
  title: 'Deepest discounts',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBelowFloorOptions(
  options: Partial<BelowFloorOptions> = {},
): BelowFloorOptions {
  const chosen = { ...BELOW_FLOOR_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
