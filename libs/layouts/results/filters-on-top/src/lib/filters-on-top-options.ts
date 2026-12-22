import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const FILTERS_ON_TOP_OPTIONS = defineOptions({
  // The list is there either way, below the map.
  startWith: oneOf(['list', 'map'], 'Start with'),
  stickyFilters: yesNo(true, 'Keep the filters in view'),
});
