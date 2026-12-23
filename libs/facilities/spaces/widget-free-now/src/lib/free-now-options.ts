/** What a market can choose about this widget. */
export interface FreeNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREE_NOW_DEFAULTS: FreeNowOptions = {
  title: 'Free now',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFreeNowOptions(
  options: Partial<FreeNowOptions> = {},
): FreeNowOptions {
  const chosen = { ...FREE_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
