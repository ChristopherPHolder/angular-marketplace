/** What a market can choose about this widget. */
export interface BiggestErrorOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BIGGEST_ERROR_DEFAULTS: BiggestErrorOptions = {
  title: 'Furthest from plan',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBiggestErrorOptions(
  options: Partial<BiggestErrorOptions> = {},
): BiggestErrorOptions {
  const chosen = { ...BIGGEST_ERROR_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
