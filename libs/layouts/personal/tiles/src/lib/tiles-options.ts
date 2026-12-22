import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const TILES_OPTIONS = defineOptions({
  size: oneOf(['airy', 'snug'], 'Space between tiles'),
  // Good for pages people come to for one thing, such as their orders.
  mainFirst: yesNo(false, 'Put the page above the tiles'),
});
