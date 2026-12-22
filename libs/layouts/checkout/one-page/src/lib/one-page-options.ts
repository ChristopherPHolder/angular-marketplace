import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const ONE_PAGE_OPTIONS = defineOptions({
  summarySide: oneOf(
    ['start', 'end'],
    'Side of the order on large screens',
    'end',
  ),
  tinted: yesNo(true, 'Tint the side with the order'),
});
