import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TWO_COLUMNS_OPTIONS = defineOptions({
  media: oneOf(
    ['wide', 'even', 'narrow'],
    'Width of the pictures on large screens',
    'even',
  ),
  reading: oneOf(
    {
      beside: 'Next to the pictures',
      below: 'Below the pictures, across the whole width',
    },
    'Where the long part stands on large screens',
  ),
  actions: oneOf(['bar', 'inline'], 'Buttons on phones'),
});
