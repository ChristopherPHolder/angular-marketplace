import { Options } from '@marketplace/core/configuration/util';

export interface FullScreenFeedOptions {
  readonly controls: boolean;
  readonly dim: boolean;
}

export const DEFAULTS: FullScreenFeedOptions = { controls: true, dim: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ controls, dim }: Options): FullScreenFeedOptions {
  return {
    controls: typeof controls === 'boolean' ? controls : DEFAULTS.controls,
    dim: typeof dim === 'boolean' ? dim : DEFAULTS.dim,
  };
}
