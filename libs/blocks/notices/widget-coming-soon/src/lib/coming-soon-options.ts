/** A picture of the market’s own, and what one sees on it. */
export interface ComingSoonPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface ComingSoonOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly opensAt: string;
  readonly pictures: readonly ComingSoonPicture[];
}

export const COMING_SOON_DEFAULTS: ComingSoonOptions = {
  title: 'Something new opens here',
  text: 'Be there when the doors open.',
  label: 'Look around meanwhile',
  link: 'search/results',
  opensAt: '',
  pictures: [],
};

/** Fills the gaps. */
export function readComingSoonOptions(
  options: Partial<ComingSoonOptions> = {},
): ComingSoonOptions {
  return { ...COMING_SOON_DEFAULTS, ...options };
}
