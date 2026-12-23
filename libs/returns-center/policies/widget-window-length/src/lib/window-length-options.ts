/** What a market can choose about this widget. */
export interface WindowLengthOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WINDOW_LENGTH_DEFAULTS: WindowLengthOptions = {
  title: 'Current return policy',
  link: 'Read the policy',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWindowLengthOptions(
  options: Partial<WindowLengthOptions> = {},
): WindowLengthOptions {
  return { ...WINDOW_LENGTH_DEFAULTS, ...options };
}
