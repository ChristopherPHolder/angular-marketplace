import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const STEPS_OPTIONS = defineOptions({
  progress: oneOf(['beside', 'top'], 'Steps on large screens'),
  card: yesNo(true, 'Put the step on a card on large screens'),
});
