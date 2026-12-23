/** What a market can choose about this widget. */
export interface LiveNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_NOW_DEFAULTS: LiveNowOptions = {
  title: 'Live now',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLiveNowOptions(
  options: Partial<LiveNowOptions> = {},
): LiveNowOptions {
  const chosen = { ...LIVE_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
