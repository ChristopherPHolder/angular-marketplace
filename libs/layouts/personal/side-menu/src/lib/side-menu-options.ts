import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const SIDE_MENU_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the menu on large screens'),
  card: yesNo(true, 'Put the extra part on a card'),
});
