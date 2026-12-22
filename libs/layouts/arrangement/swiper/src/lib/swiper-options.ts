import {
  anyNumber,
  defineOptions,
  distance,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const SWIPER_OPTIONS = defineOptions({
  gap: distance(),
  perView: anyNumber({ standard: 4, min: 1, max: 8 }, 'Widgets in view'),
  // Part of the next one shows that there is more.
  perViewOnPhone: anyNumber(
    { standard: 1.2, min: 1, max: 4 },
    'Widgets in view on a phone',
  ),
  dots: yesNo(true, 'Dots below the widgets'),
  everySeconds: wholeNumber(
    { standard: 0, min: 0, max: 30 },
    'Seconds until it moves by itself (0 is never)',
  ),
});
