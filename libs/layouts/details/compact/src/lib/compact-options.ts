import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const COMPACT_OPTIONS = defineOptions({
  unfolded: yesNo(false, 'Start with everything unfolded'),
  thumbnail: oneOf(['small', 'medium'], 'Size of the pictures'),
});
