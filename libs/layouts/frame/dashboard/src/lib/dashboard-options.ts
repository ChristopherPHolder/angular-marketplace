import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const DASHBOARD_OPTIONS = defineOptions({
  density: oneOf(['comfortable', 'compact'], 'Spacing'),
  asideOpen: yesNo(true, 'Start with the panel open'),
});
