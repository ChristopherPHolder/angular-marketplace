/** What a market can choose about this widget. */
export interface WaitingPickupsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_PICKUPS_DEFAULTS: WaitingPickupsOptions = {
  title: 'Waiting to be picked up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingPickupsOptions(
  options: Partial<WaitingPickupsOptions> = {},
): WaitingPickupsOptions {
  const chosen = { ...WAITING_PICKUPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
