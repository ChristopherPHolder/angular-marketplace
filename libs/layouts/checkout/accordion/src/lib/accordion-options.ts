import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const ACCORDION_OPTIONS = defineOptions({
  first: oneOf(['main', 'summary'], 'Open first'),
  numbered: yesNo(true, 'Number the parts'),
});
