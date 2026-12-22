/** A picture of the market’s own, and what one sees on it. */
export interface ImageBannerPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface ImageBannerOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly pictures: readonly ImageBannerPicture[];
}

export const IMAGE_BANNER_DEFAULTS: ImageBannerOptions = {
  title: 'Have a look around',
  text: 'See what people here have for sale, and save what you like.',
  label: 'Start looking',
  link: 'search/results',
  pictures: [],
};

/** Fills the gaps. */
export function readImageBannerOptions(
  options: Partial<ImageBannerOptions> = {},
): ImageBannerOptions {
  return { ...IMAGE_BANNER_DEFAULTS, ...options };
}
