/** What a market can choose about this widget. */
export interface WaitingForYouOptions {
  readonly title: string;
}

export const WAITING_FOR_YOU_DEFAULTS: WaitingForYouOptions = {
  title: 'Your orders right now',
};

/** Fills the gaps. */
export function readWaitingForYouOptions(
  options: Partial<WaitingForYouOptions> = {},
): WaitingForYouOptions {
  return { ...WAITING_FOR_YOU_DEFAULTS, ...options };
}
