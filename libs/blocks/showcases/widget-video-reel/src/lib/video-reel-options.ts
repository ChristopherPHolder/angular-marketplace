/** What a market can choose about this widget. */
export interface VideoReelOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIDEO_REEL_DEFAULTS: VideoReelOptions = {
  title: 'See it move',
  count: 8,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVideoReelOptions(
  options: Partial<VideoReelOptions> = {},
): VideoReelOptions {
  const chosen = { ...VIDEO_REEL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(16, Math.max(2, chosen.count)),
  };
}
