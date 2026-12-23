/** What a market can choose about this widget. */
export interface FailingNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILING_NOW_DEFAULTS: FailingNowOptions = {
  title: 'Failing now',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailingNowOptions(
  options: Partial<FailingNowOptions> = {},
): FailingNowOptions {
  const chosen = { ...FAILING_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
