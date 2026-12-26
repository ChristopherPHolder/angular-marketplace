/** What a market can choose about this widget. */
export interface SearchTrailOptions {
  /** What the results are called there. */
  readonly results: string;
}

export const SEARCH_TRAIL_DEFAULTS: SearchTrailOptions = {
  results: 'Results',
};

/** Fills the gaps. */
export function readSearchTrailOptions(
  options: Partial<SearchTrailOptions> = {},
): SearchTrailOptions {
  return { ...SEARCH_TRAIL_DEFAULTS, ...options };
}
