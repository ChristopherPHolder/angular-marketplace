import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const EVEN_GRID_OPTIONS = defineOptions({
  gap: distance(),
  minWidth: wholeNumber(
    { standard: 240, min: 120, max: 600 },
    'Smallest width of a widget, in pixels',
  ),
  maxColumns: wholeNumber({ standard: 4, min: 1, max: 8 }, 'Most columns'),
  sameHeight: yesNo(true, 'Same height for every widget in a row'),
  onPhone: oneOf(
    { grid: 'Two columns', stack: 'One column', swiper: 'A row to swipe' },
    'On a phone',
  ),
});
