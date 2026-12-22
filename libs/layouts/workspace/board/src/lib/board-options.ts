import { Options } from '@marketplace/core/configuration/util';

export interface BoardOptions {
  readonly detailOpen: boolean;
  readonly arrows: boolean;
}

export const BOARD_DEFAULTS: BoardOptions = { detailOpen: false, arrows: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readBoardOptions({
  detailOpen,
  arrows,
}: Options): BoardOptions {
  return {
    detailOpen:
      typeof detailOpen === 'boolean' ? detailOpen : BOARD_DEFAULTS.detailOpen,
    arrows: typeof arrows === 'boolean' ? arrows : BOARD_DEFAULTS.arrows,
  };
}
