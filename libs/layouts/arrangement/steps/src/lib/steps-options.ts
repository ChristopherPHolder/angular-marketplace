import {
  defineOptions,
  oneOf,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const STEPS_OPTIONS = defineOptions({
  order: oneOf(
    { fixed: 'One after another', free: 'Any step at any time' },
    'Order',
  ),
  headingLevel: wholeNumber(
    { standard: 2, min: 2, max: 6 },
    'Level of the headings',
  ),
});
