/**
 * A listing by its id, and where it is on the picture, in percent from the
 * left and from the top.
 */
export interface Spot {
  readonly listing: string;
  readonly left: number;
  readonly top: number;
}

/** What a market can choose about this widget. */
export interface LookbookOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly picture: string;
  readonly shows: string;
  readonly spots: readonly Spot[];
  readonly whenEmpty: 'hide' | 'say';
}

export const LOOKBOOK_DEFAULTS: LookbookOptions = {
  title: 'Looks good together',
  text: '',
  label: 'See all of it',
  link: 'search/results',
  picture: '',
  shows: '',
  spots: [],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readLookbookOptions(
  options: Partial<LookbookOptions> = {},
): LookbookOptions {
  return { ...LOOKBOOK_DEFAULTS, ...options };
}
