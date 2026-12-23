/** What a market can choose about this widget. */
export interface WaitingPicksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_PICKS_DEFAULTS: WaitingPicksOptions = {
  title: 'Waiting to be picked',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingPicksOptions(
  options: Partial<WaitingPicksOptions> = {},
): WaitingPicksOptions {
  const chosen = { ...WAITING_PICKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
