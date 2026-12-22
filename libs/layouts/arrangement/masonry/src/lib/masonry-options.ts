import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const MASONRY_OPTIONS = defineOptions({
  gap: distance(),
  columnWidth: wholeNumber(
    { standard: 280, min: 160, max: 600 },
    'Smallest width of a column, in pixels',
  ),
  onPhone: oneOf(
    {
      'lead-first': 'One large, then two columns',
      'two-columns': 'Two columns',
      stack: 'One column',
    },
    'On a phone',
  ),
});
