/** Something there is to say about it. */
export interface ProductHeroPoint {
  readonly title: string;
  readonly text: string;
  /** While scrolling: which picture goes with it, from 1. The next one without it. */
  readonly picture?: string;
}

/** What a market can choose about this widget. */
export interface ProductHeroOptions {
  readonly show: 'most-wanted' | 'newest';
  /** The id of this one instead, such as `demo:12`. */
  readonly listing: string;
  readonly label: string;
  /** On a stage: what the page says, instead of the name of a thing. */
  readonly title: string;
  readonly text: string;
  /** What comes up one after the other while it turns, or while people scroll. */
  readonly points: readonly ProductHeroPoint[];
  readonly whenEmpty: 'hide' | 'say';
}

export const PRODUCT_HERO_DEFAULTS: ProductHeroOptions = {
  show: 'most-wanted',
  listing: '',
  label: 'Have a closer look',
  title: '',
  text: '',
  points: [],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readProductHeroOptions(
  options: Partial<ProductHeroOptions> = {},
): ProductHeroOptions {
  return { ...PRODUCT_HERO_DEFAULTS, ...options };
}
