import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const HEADER_AND_FOOTER_OPTIONS = defineOptions({
  width: oneOf(['narrow', 'wide', 'full'], 'Page width', 'wide'),
  navigation: oneOf(['beside', 'below'], 'Menu on large screens'),
  stickyHeader: yesNo(true, 'Keep the header in view'),
});
