import { Options } from '@marketplace/core/configuration/util';

export interface SplitScreenOptions {
  readonly share: number;
  readonly asideFirst: boolean;
}

export const SPLIT_SCREEN_DEFAULTS: SplitScreenOptions = {
  share: 50,
  asideFirst: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSplitScreenOptions({
  share,
  asideFirst,
}: Options): SplitScreenOptions {
  return {
    share:
      typeof share === 'number' && share >= 30 && share <= 70
        ? share
        : SPLIT_SCREEN_DEFAULTS.share,
    asideFirst:
      typeof asideFirst === 'boolean'
        ? asideFirst
        : SPLIT_SCREEN_DEFAULTS.asideFirst,
  };
}
