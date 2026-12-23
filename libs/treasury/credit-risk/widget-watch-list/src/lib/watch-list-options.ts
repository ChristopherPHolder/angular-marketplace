/** What a market can choose about this widget. */
export interface WatchListOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WATCH_LIST_DEFAULTS: WatchListOptions = {
  title: 'Watch list',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWatchListOptions(
  options: Partial<WatchListOptions> = {},
): WatchListOptions {
  const chosen = { ...WATCH_LIST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
