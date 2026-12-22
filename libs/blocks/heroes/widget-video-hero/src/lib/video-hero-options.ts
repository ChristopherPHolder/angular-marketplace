/** A picture of the market’s own, and what one sees on it. */
export interface VideoHeroPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface VideoHeroOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly video: string;
  readonly lines: readonly string[];
  readonly pictures: readonly VideoHeroPicture[];
}

export const VIDEO_HERO_DEFAULTS: VideoHeroOptions = {
  title: 'Made to be used',
  text: 'Bought here, repaired here, passed on here.',
  label: 'Start looking',
  link: 'search/results',
  video: '/demo/tour.mp4',
  lines: ['Find it.', 'Love it.', 'Pass it on.'],
  pictures: [],
};

/** Fills the gaps. */
export function readVideoHeroOptions(
  options: Partial<VideoHeroOptions> = {},
): VideoHeroOptions {
  return { ...VIDEO_HERO_DEFAULTS, ...options };
}
