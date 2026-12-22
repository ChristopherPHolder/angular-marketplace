import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TWO_COLUMNS_OPTIONS = defineOptions({
  media: oneOf(
    ['wide', 'even', 'narrow'],
    'Width of the pictures on large screens',
    'even',
  ),
  actions: oneOf(['bar', 'inline'], 'Buttons on phones'),
});
