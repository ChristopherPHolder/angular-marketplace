/** What a market can choose about this widget. */
export interface VideoPlayerOptions {
  readonly title: string;
}

export const VIDEO_PLAYER_DEFAULTS: VideoPlayerOptions = {
  title: 'Watch it',
};

/** Fills the gaps. */
export function readVideoPlayerOptions(
  options: Partial<VideoPlayerOptions> = {},
): VideoPlayerOptions {
  return { ...VIDEO_PLAYER_DEFAULTS, ...options };
}
