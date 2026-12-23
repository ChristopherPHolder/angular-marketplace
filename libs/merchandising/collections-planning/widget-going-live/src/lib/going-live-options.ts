/** What a market can choose about this widget. */
export interface GoingLiveOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GOING_LIVE_DEFAULTS: GoingLiveOptions = {
  title: 'Next to go live',
  link: 'Open the plan',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readGoingLiveOptions(
  options: Partial<GoingLiveOptions> = {},
): GoingLiveOptions {
  return { ...GOING_LIVE_DEFAULTS, ...options };
}
