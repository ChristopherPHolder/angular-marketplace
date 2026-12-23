/** What a market can choose about this widget. */
export interface TopImageOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_IMAGE_DEFAULTS: TopImageOptions = {
  title: 'Image of the week',
  link: 'Open the image',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopImageOptions(
  options: Partial<TopImageOptions> = {},
): TopImageOptions {
  return { ...TOP_IMAGE_DEFAULTS, ...options };
}
