/** What a market can choose about this widget. */
export interface SearchHeroOptions {
  readonly title: string;
  readonly text: string;
  readonly placeholder: string;
}

export const SEARCH_HERO_DEFAULTS: SearchHeroOptions = {
  title: 'Find your next favourite',
  text: 'Everything people here have for sale, in one place.',
  placeholder: 'What are you looking for?',
};

/** Fills the gaps. */
export function readSearchHeroOptions(
  options: Partial<SearchHeroOptions> = {},
): SearchHeroOptions {
  return { ...SEARCH_HERO_DEFAULTS, ...options };
}
