import { Options } from '@marketplace/core/configuration/util';

export interface FullScreenFeedOptions {
  readonly controls: boolean;
  readonly dim: boolean;
}

export const FULL_SCREEN_FEED_DEFAULTS: FullScreenFeedOptions = {
  controls: true,
  dim: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readFullScreenFeedOptions({
  controls,
  dim,
}: Options): FullScreenFeedOptions {
  return {
    controls:
      typeof controls === 'boolean'
        ? controls
        : FULL_SCREEN_FEED_DEFAULTS.controls,
    dim: typeof dim === 'boolean' ? dim : FULL_SCREEN_FEED_DEFAULTS.dim,
  };
}
