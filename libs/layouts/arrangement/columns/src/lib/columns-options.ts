import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const COLUMNS_OPTIONS = defineOptions({
  gap: distance(),
  columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
  split: oneOf(
    { equal: 'None', first: 'The first', last: 'The last' },
    'Which column is wider',
  ),
  dividers: yesNo(false, 'Lines between columns'),
  onPhone: oneOf(
    {
      stack: 'Below each other',
      'last-first': 'Below each other, the last on top',
      swiper: 'A row to swipe',
    },
    'On a phone',
  ),
});
