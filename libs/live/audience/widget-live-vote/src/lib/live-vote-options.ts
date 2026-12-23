/** What a market can choose about this widget. */
export interface LiveVoteOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_VOTE_DEFAULTS: LiveVoteOptions = {
  title: 'Questions from the audience',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLiveVoteOptions(
  options: Partial<LiveVoteOptions> = {},
): LiveVoteOptions {
  const chosen = { ...LIVE_VOTE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
