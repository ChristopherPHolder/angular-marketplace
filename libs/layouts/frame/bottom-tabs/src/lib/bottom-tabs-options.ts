import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const BOTTOM_TABS_OPTIONS = defineOptions({
  bar: oneOf(['floating', 'attached'], 'Tab bar on phones'),
  rail: oneOf(['start', 'end'], 'Side of the rail on large screens'),
  hideOnScroll: yesNo(false, 'Hide the tab bar on the way down'),
});
