/** What a market can choose about this widget. */
export interface UnitMismatchOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNIT_MISMATCH_DEFAULTS: UnitMismatchOptions = {
  title: 'Units that clash',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnitMismatchOptions(
  options: Partial<UnitMismatchOptions> = {},
): UnitMismatchOptions {
  const chosen = { ...UNIT_MISMATCH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
