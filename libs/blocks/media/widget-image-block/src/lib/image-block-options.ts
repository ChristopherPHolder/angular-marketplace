/** A picture of the market’s own, and what one sees on it. */
export interface ImageBlockPicture {
  readonly address: string;
  readonly shows: string;
  /** Its size in pixels, so that it keeps its shape. */
  readonly width?: number;
  readonly height?: number;
}

/** What a market can choose about this widget. */
export interface ImageBlockOptions {
  readonly pictures: readonly ImageBlockPicture[];
  readonly caption: string;
  readonly link: string;
  readonly shape: 'as it is' | 'wide' | 'square' | 'tall';
}

export const IMAGE_BLOCK_DEFAULTS: ImageBlockOptions = {
  pictures: [],
  caption: '',
  link: '',
  shape: 'as it is',
};

/** Fills the gaps. */
export function readImageBlockOptions(
  options: Partial<ImageBlockOptions> = {},
): ImageBlockOptions {
  return { ...IMAGE_BLOCK_DEFAULTS, ...options };
}
