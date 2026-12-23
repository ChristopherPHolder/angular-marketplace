/** What a market can choose about this widget. */
export interface WhoIsHereOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WHO_IS_HERE_DEFAULTS: WhoIsHereOptions = {
  title: 'Who is here',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWhoIsHereOptions(
  options: Partial<WhoIsHereOptions> = {},
): WhoIsHereOptions {
  const chosen = { ...WHO_IS_HERE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
