import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const STICKY_PAIR_OPTIONS = defineOptions({
  gap: distance(),
  sticky: oneOf(
    { first: 'The first', last: 'The last' },
    'Which widget stays in view',
  ),
  share: wholeNumber(
    { standard: 50, min: 25, max: 75 },
    'Its width next to the others, in percent',
  ),
  // Leaves room for a sticky header.
  offset: wholeNumber(
    { standard: 16, min: 0, max: 200 },
    'Distance from the top of the window, in pixels',
  ),
  pinOnPhone: yesNo(true, 'Start pinned on a phone'),
});
