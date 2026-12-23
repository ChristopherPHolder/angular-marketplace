/** What a market can choose about this widget. */
export interface WaitingOnMeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_ON_ME_DEFAULTS: WaitingOnMeOptions = {
  title: 'Waiting on me',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingOnMeOptions(
  options: Partial<WaitingOnMeOptions> = {},
): WaitingOnMeOptions {
  const chosen = { ...WAITING_ON_ME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
