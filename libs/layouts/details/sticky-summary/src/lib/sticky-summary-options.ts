import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const STICKY_SUMMARY_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the summary on large screens', 'end'),
  card: oneOf(['raised', 'plain'], 'Look of the summary on large screens'),
});
