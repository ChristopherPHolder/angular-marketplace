import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;
const BACKDROPS = ['dim', 'blur', 'plain'] as const;

export interface SideSheetOptions {
  readonly side: (typeof SIDES)[number];
  readonly backdrop: (typeof BACKDROPS)[number];
  readonly tall: boolean;
}

export const DEFAULTS: SideSheetOptions = {
  side: 'end',
  backdrop: 'blur',
  tall: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  side,
  backdrop,
  tall,
}: Options): SideSheetOptions {
  return {
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
    backdrop:
      BACKDROPS.find((known) => known === backdrop) ?? DEFAULTS.backdrop,
    tall: typeof tall === 'boolean' ? tall : DEFAULTS.tall,
  };
}
