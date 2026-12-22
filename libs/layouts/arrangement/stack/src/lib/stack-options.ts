import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const STACK_OPTIONS = defineOptions({
  gap: distance(),
  dividers: yesNo(false, 'Lines between widgets'),
  width: oneOf({ full: 'Full width', reading: 'Comfortable to read' }, 'Width'),
  foldAfter: wholeNumber(
    { standard: 0, min: 0, max: 20 },
    'Widgets a phone shows before "Show more" (0 shows all)',
  ),
});
