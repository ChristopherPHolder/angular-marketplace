import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;
const BACKDROPS = ['dim', 'blur', 'plain'] as const;

export interface SideSheetOptions {
  readonly side: (typeof SIDES)[number];
  readonly backdrop: (typeof BACKDROPS)[number];
  readonly tall: boolean;
}

export const SIDE_SHEET_DEFAULTS: SideSheetOptions = {
  side: 'end',
  backdrop: 'blur',
  tall: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSideSheetOptions({
  side,
  backdrop,
  tall,
}: Options): SideSheetOptions {
  return {
    side: SIDES.find((known) => known === side) ?? SIDE_SHEET_DEFAULTS.side,
    backdrop:
      BACKDROPS.find((known) => known === backdrop) ??
      SIDE_SHEET_DEFAULTS.backdrop,
    tall: typeof tall === 'boolean' ? tall : SIDE_SHEET_DEFAULTS.tall,
  };
}
