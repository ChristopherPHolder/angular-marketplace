import { defineOptions, yesNo } from '@marketplace/core/layout/util';

export const BOARD_OPTIONS = defineOptions({
  detailOpen: yesNo(false, 'Start with the details open'),
  arrows: yesNo(true, 'Buttons to move the board sideways on large screens'),
});
