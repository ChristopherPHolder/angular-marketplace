/** What a market can choose about this widget. */
export interface PositionShiftOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POSITION_SHIFT_DEFAULTS: PositionShiftOptions = {
  title: 'Recently repriced',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPositionShiftOptions(
  options: Partial<PositionShiftOptions> = {},
): PositionShiftOptions {
  const chosen = { ...POSITION_SHIFT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
