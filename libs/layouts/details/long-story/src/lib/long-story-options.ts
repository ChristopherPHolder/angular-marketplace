import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const LONG_STORY_OPTIONS = defineOptions({
  chapters: yesNo(true, 'Show the chapters'),
  measure: oneOf(['narrow', 'medium'], 'Length of a line'),
});
