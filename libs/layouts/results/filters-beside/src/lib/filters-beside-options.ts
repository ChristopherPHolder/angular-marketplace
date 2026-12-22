import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const FILTERS_BESIDE_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the filters'),
  filtersOpen: yesNo(true, 'Start with the filters open on large screens'),
});
