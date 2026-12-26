import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const SIDEBAR_OPTIONS = defineOptions({
  gap: distance(),
  side: oneOf(
    { start: 'Before the main part', end: 'After the main part' },
    'Side',
    'end',
  ),
  width: oneOf(['narrow', 'medium', 'wide'], 'Width of the sidebar', 'medium'),
  main: wholeNumber(
    { standard: 1, min: 1, max: 6 },
    'Widgets in the main part',
  ),
  sticky: yesNo(true, 'Keep the sidebar in view while scrolling'),
  openOnPhone: yesNo(false, 'Start unfolded on a phone'),
});
