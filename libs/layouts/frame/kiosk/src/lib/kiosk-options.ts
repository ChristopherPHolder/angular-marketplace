import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const KIOSK_OPTIONS = defineOptions({
  // Not everybody knows that a screen in a shop can be swiped.
  scrollButtons: yesNo(true, 'Large buttons to scroll'),
  size: oneOf(['large', 'huge'], 'Size of text and buttons'),
});
