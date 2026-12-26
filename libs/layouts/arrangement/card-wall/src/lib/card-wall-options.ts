import {
  defineOptions,
  distance,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const CARD_WALL_OPTIONS = defineOptions({
  gap: distance(),
  rows: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Rows on large screens'),
});
