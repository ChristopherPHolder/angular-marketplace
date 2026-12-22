import {
  defineOptions,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const STICKY_BAR_OPTIONS = defineOptions({
  // At the bottom until you reach its place on the page, or at the top once you are past it.
  edge: oneOf(['top', 'bottom'], 'Edge of the screen', 'bottom'),
  closable: yesNo(false, 'Let people close it'),
  shownOnPhone: wholeNumber(
    { standard: 2, min: 1, max: 3 },
    'Widgets a phone shows before "More"',
  ),
  hideOnScrollDown: yesNo(false, 'Hide on a phone while scrolling down'),
});
