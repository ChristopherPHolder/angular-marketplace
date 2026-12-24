/** What a market can choose about this widget. */
export interface SearchHeroOptions {
  readonly title: string;
  readonly text: string;
  readonly placeholder: string;
  /**
   * Names of questions with choices from the catalog, such as `brand`. People
   * pick from those instead of typing words.
   */
  readonly asks: readonly string[];
}

export const SEARCH_HERO_DEFAULTS: SearchHeroOptions = {
  title: 'Find your next favourite',
  text: 'Everything people here have for sale, in one place.',
  placeholder: 'What are you looking for?',
  asks: [],
};

/** Fills the gaps. */
export function readSearchHeroOptions(
  options: Partial<SearchHeroOptions> = {},
): SearchHeroOptions {
  return { ...SEARCH_HERO_DEFAULTS, ...options };
}
