import { Options } from '@marketplace/core/configuration/util';

const BACKDROPS = ['glow', 'plain'] as const;

export interface LinkHubOptions {
  readonly extraFirst: boolean;
  readonly backdrop: (typeof BACKDROPS)[number];
}

export const DEFAULTS: LinkHubOptions = { extraFirst: false, backdrop: 'glow' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ extraFirst, backdrop }: Options): LinkHubOptions {
  return {
    extraFirst:
      typeof extraFirst === 'boolean' ? extraFirst : DEFAULTS.extraFirst,
    backdrop:
      BACKDROPS.find((known) => known === backdrop) ?? DEFAULTS.backdrop,
  };
}
