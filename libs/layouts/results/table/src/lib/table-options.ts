import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TABLE_OPTIONS = defineOptions({
  filters: oneOf(['row', 'drawer'], 'Filters on large screens'),
  density: oneOf(['comfortable', 'compact'], 'Spacing', 'compact'),
});
