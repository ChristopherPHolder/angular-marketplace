import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const SHOP_WINDOW_OPTIONS = defineOptions({
  heroHeight: oneOf(['medium', 'tall', 'full'], 'Height of the window', 'tall'),
  extra: oneOf(
    ['beside', 'below'],
    'Where the extra part goes on large screens',
    'below',
  ),
});
