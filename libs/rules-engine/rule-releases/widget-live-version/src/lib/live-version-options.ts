/** What a market can choose about this widget. */
export interface LiveVersionOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_VERSION_DEFAULTS: LiveVersionOptions = {
  title: 'What is live',
  link: 'Open the release',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLiveVersionOptions(
  options: Partial<LiveVersionOptions> = {},
): LiveVersionOptions {
  return { ...LIVE_VERSION_DEFAULTS, ...options };
}
