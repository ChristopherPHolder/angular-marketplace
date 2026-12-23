/** What a market can choose about this widget. */
export interface EndingSoonOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ENDING_SOON_DEFAULTS: EndingSoonOptions = {
  title: 'Ending soon',
  link: 'Open the challenge',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEndingSoonOptions(
  options: Partial<EndingSoonOptions> = {},
): EndingSoonOptions {
  return { ...ENDING_SOON_DEFAULTS, ...options };
}
