import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const TABLE_OPTIONS = defineOptions({
  density: oneOf(['comfortable', 'compact'], 'Spacing', 'compact'),
  detailOpen: yesNo(true, 'Start with the details open'),
});
