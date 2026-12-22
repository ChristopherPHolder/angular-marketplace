import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const IMMERSIVE_OPTIONS = defineOptions({
  // A clear one turns solid as soon as somebody scrolls.
  header: oneOf(['clear', 'solid'], 'Header over the page'),
  asideOpen: yesNo(false, 'Start with the extra panel open'),
});
