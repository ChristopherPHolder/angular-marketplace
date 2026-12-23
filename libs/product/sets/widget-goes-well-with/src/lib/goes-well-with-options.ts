/** What a market can choose about this widget. */
export interface GoesWellWithOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GOES_WELL_WITH_DEFAULTS: GoesWellWithOptions = {
  title: 'Goes well with',
  attribute: 'goes-with',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGoesWellWithOptions(
  options: Partial<GoesWellWithOptions> = {},
): GoesWellWithOptions {
  return { ...GOES_WELL_WITH_DEFAULTS, ...options };
}
