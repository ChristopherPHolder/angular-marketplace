import {
  defineOptions,
  distance,
  oneOf,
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
  sticky: yesNo(true, 'Keep the sidebar in view while scrolling'),
  openOnPhone: yesNo(false, 'Start unfolded on a phone'),
});
