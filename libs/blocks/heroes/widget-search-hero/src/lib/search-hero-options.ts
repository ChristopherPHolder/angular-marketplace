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
  /** For `with-picture`: its address on the market's own server. */
  readonly picture: string;
  /** For `with-picture`: a few words on a tab above the question. The title is only read out then. */
  readonly tab: string;
  /** For `with-picture`: answers people pick most, below the question. */
  readonly linksTitle: string;
  readonly links: readonly { readonly label: string; readonly link: string }[];
}

export const SEARCH_HERO_DEFAULTS: SearchHeroOptions = {
  title: 'Find your next favourite',
  text: 'Everything people here have for sale, in one place.',
  placeholder: 'What are you looking for?',
  asks: [],
  picture: '',
  tab: '',
  linksTitle: '',
  links: [],
};

/** Fills the gaps. */
export function readSearchHeroOptions(
  options: Partial<SearchHeroOptions> = {},
): SearchHeroOptions {
  return { ...SEARCH_HERO_DEFAULTS, ...options };
}
