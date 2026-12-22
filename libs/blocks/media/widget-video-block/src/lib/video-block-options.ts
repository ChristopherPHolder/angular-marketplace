/** A picture of the market’s own, and what one sees on it. */
export interface VideoBlockPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface VideoBlockOptions {
  readonly title: string;
  readonly text: string;
  readonly video: string;
  readonly pictures: readonly VideoBlockPicture[];
}

export const VIDEO_BLOCK_DEFAULTS: VideoBlockOptions = {
  title: 'See how it is done',
  text: 'Press play, and have a look around.',
  video: '/demo/tour.mp4',
  pictures: [],
};

/** Fills the gaps. */
export function readVideoBlockOptions(
  options: Partial<VideoBlockOptions> = {},
): VideoBlockOptions {
  return { ...VIDEO_BLOCK_DEFAULTS, ...options };
}
