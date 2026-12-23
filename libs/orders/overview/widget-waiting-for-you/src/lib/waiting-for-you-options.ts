/** What a market can choose about this widget. */
export interface WaitingForYouOptions {
  readonly title: string;
  /** How many at most. The rest is on the page. */
  readonly most: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_FOR_YOU_DEFAULTS: WaitingForYouOptions = {
  title: 'Waiting for you',
  most: 4,
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readWaitingForYouOptions(
  options: Partial<WaitingForYouOptions> = {},
): WaitingForYouOptions {
  return { ...WAITING_FOR_YOU_DEFAULTS, ...options };
}
