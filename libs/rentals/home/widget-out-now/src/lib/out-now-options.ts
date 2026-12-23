/** What a market can choose about this widget. */
export interface OutNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUT_NOW_DEFAULTS: OutNowOptions = {
  title: 'Out right now',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutNowOptions(
  options: Partial<OutNowOptions> = {},
): OutNowOptions {
  const chosen = { ...OUT_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
