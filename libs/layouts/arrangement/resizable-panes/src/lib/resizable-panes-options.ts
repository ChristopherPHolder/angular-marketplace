import {
  defineOptions,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const RESIZABLE_PANES_OPTIONS = defineOptions({
  // The others share the rest.
  first: wholeNumber(
    { standard: 50, min: 10, max: 90 },
    'Width of the first pane, in percent',
  ),
  smallest: wholeNumber(
    { standard: 15, min: 5, max: 30 },
    'Smallest width of a pane, in percent',
  ),
  sameHeight: yesNo(false, 'Same height, and each pane scrolls by itself'),
});
