/** What a market can choose about this widget. */
export interface OverflowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERFLOW_DEFAULTS: OverflowOptions = {
  title: 'Where cases pile up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverflowOptions(
  options: Partial<OverflowOptions> = {},
): OverflowOptions {
  const chosen = { ...OVERFLOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
