/** What a market can choose about this widget. */
export interface CountdownOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COUNTDOWN_DEFAULTS: CountdownOptions = {
  title: 'Next launch',
  link: 'Open the launch',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCountdownOptions(
  options: Partial<CountdownOptions> = {},
): CountdownOptions {
  return { ...COUNTDOWN_DEFAULTS, ...options };
}
