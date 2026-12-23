/** What a market can choose about this widget. */
export interface LaunchCountdownOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAUNCH_COUNTDOWN_DEFAULTS: LaunchCountdownOptions = {
  title: 'Next preorder due',
  link: 'Open the order',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLaunchCountdownOptions(
  options: Partial<LaunchCountdownOptions> = {},
): LaunchCountdownOptions {
  return { ...LAUNCH_COUNTDOWN_DEFAULTS, ...options };
}
