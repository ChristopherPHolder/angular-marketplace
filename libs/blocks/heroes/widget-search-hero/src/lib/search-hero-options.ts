/** What a market can choose about this widget. */
export interface SearchHeroOptions {
  readonly title: string;
  readonly text: string;
  readonly placeholder: string;
  readonly count: number;
}

export const SEARCH_HERO_DEFAULTS: SearchHeroOptions = {
  title: 'Find your next favourite',
  text: 'Everything people here have for sale, in one place.',
  placeholder: 'What are you looking for?',
  count: 8,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSearchHeroOptions(
  options: Partial<SearchHeroOptions> = {},
): SearchHeroOptions {
  const chosen = { ...SEARCH_HERO_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(12, Math.max(3, chosen.count)),
  };
}
