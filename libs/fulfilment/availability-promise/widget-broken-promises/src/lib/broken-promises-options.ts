/** What a market can choose about this widget. */
export interface BrokenPromisesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKEN_PROMISES_DEFAULTS: BrokenPromisesOptions = {
  title: 'Broken promises',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokenPromisesOptions(
  options: Partial<BrokenPromisesOptions> = {},
): BrokenPromisesOptions {
  const chosen = { ...BROKEN_PROMISES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
