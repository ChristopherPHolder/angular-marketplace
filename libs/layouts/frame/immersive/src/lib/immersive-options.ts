import { Options } from '@marketplace/core/configuration/util';

const HEADERS = ['clear', 'solid'] as const;

export interface ImmersiveOptions {
  /** A clear one turns solid as soon as somebody scrolls. */
  readonly header: (typeof HEADERS)[number];
  readonly asideOpen: boolean;
}

export const IMMERSIVE_DEFAULTS: ImmersiveOptions = {
  header: 'clear',
  asideOpen: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readImmersiveOptions({
  header,
  asideOpen,
}: Options): ImmersiveOptions {
  return {
    header:
      HEADERS.find((known) => known === header) ?? IMMERSIVE_DEFAULTS.header,
    asideOpen:
      typeof asideOpen === 'boolean' ? asideOpen : IMMERSIVE_DEFAULTS.asideOpen,
  };
}
