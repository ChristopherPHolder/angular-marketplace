import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TABS_OPTIONS = defineOptions({
  first: oneOf(['main', 'side', 'related'], 'Open first'),
  list: oneOf(['top', 'beside'], 'Tabs on large screens'),
});
