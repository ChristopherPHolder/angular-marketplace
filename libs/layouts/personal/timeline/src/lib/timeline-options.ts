import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const TIMELINE_OPTIONS = defineOptions({
  line: oneOf(['side', 'middle'], 'The line on large screens', 'middle'),
  now: yesNo(true, 'Mark the present'),
});
