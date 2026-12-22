/** A button that leads somewhere. */
export interface OpeningLink {
  readonly label: string;
  /** Within the market, or another site. */
  readonly path: string;
}

/** What a market can choose about this widget. */
export interface OpeningOptions {
  readonly heading: string;
  readonly text: string;
  /** The address of a picture. Without one the name of the company fills the place. */
  readonly picture: string;
  /** What one sees on it. */
  readonly shows: string;
  /** The first one stands out. */
  readonly links: readonly OpeningLink[];
}

export const OPENING_DEFAULTS: OpeningOptions = {
  heading: 'Good things deserve another owner',
  text: '{company} brings together people who have something and people who are looking for it.',
  picture: '',
  shows: '',
  links: [],
};

/** Fills the gaps. */
export function readOpeningOptions(
  options: Partial<OpeningOptions> = {},
): OpeningOptions {
  return { ...OPENING_DEFAULTS, ...options };
}
