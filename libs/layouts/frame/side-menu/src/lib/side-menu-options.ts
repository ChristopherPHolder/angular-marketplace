import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const SIDE_MENU_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the menu'),
  // On large screens. A phone always starts without it.
  folded: yesNo(false, 'Start with the menu folded away'),
});
