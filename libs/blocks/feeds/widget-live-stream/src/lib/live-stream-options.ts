/** What a market can choose about this widget. */
export interface LiveStreamOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_STREAM_DEFAULTS: LiveStreamOptions = {
  title: 'Just in',
  count: 8,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLiveStreamOptions(
  options: Partial<LiveStreamOptions> = {},
): LiveStreamOptions {
  const chosen = { ...LIVE_STREAM_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
