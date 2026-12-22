import { Options } from '@marketplace/core/configuration/util';

const BACKDROPS = ['glow', 'plain'] as const;

export interface LinkHubOptions {
  readonly extraFirst: boolean;
  readonly backdrop: (typeof BACKDROPS)[number];
}

export const LINK_HUB_DEFAULTS: LinkHubOptions = {
  extraFirst: false,
  backdrop: 'glow',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readLinkHubOptions({
  extraFirst,
  backdrop,
}: Options): LinkHubOptions {
  return {
    extraFirst:
      typeof extraFirst === 'boolean'
        ? extraFirst
        : LINK_HUB_DEFAULTS.extraFirst,
    backdrop:
      BACKDROPS.find((known) => known === backdrop) ??
      LINK_HUB_DEFAULTS.backdrop,
  };
}
