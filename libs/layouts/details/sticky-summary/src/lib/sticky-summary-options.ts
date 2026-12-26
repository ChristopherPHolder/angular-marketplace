import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const STICKY_SUMMARY_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the summary on large screens', 'end'),
  card: oneOf(
    {
      raised: 'In a raised card',
      plain: 'In a plain card',
      none: 'No card, and as long as it is',
    },
    'Look of the summary on large screens',
  ),
  aside: oneOf(
    { below: 'Below the summary', above: 'Above everything' },
    'Where the side part stands on large screens',
  ),
});
