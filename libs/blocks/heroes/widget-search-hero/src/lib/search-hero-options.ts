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
  /** For `with-picture` and `on-the-water`: its address on the market's own server. */
  readonly picture: string;
  /** For `on-the-water`: another one for a window that is higher than wide. */
  readonly tallPicture: string;
  /** For `on-the-water`: what there is to see until the picture is here, as a tiny `data:image/webp`. */
  readonly preview: string;
  readonly tallPreview: string;
  /** For `on-the-water`: where the sea begins, from 0 at the top of the picture to 1. */
  readonly horizon: number;
  /**
   * For `on-the-water`: a boat that rocks. How far from the left it is, where
   * its waterline is and half its width, all as shares of the picture:
   * `0.82 0.6 0.14`.
   */
  readonly boat: string;
  readonly tallBoat: string;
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
  tallPicture: '',
  preview: '',
  tallPreview: '',
  horizon: 0.5,
  boat: '',
  tallBoat: '',
  tab: '',
  linksTitle: '',
  links: [],
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSearchHeroOptions(
  options: Partial<SearchHeroOptions> = {},
): SearchHeroOptions {
  const chosen = { ...SEARCH_HERO_DEFAULTS, ...options };
  return {
    ...chosen,
    horizon: Math.min(0.9, Math.max(0.1, chosen.horizon)),
  };
}
