/** What a market can choose about this widget. */
export interface WaitingForMeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_FOR_ME_DEFAULTS: WaitingForMeOptions = {
  title: 'Waiting for your approval',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingForMeOptions(
  options: Partial<WaitingForMeOptions> = {},
): WaitingForMeOptions {
  const chosen = { ...WAITING_FOR_ME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
