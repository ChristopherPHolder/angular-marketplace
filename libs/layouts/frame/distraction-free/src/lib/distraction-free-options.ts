import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const DISTRACTION_FREE_OPTIONS = defineOptions({
  width: oneOf(['narrow', 'medium'], 'Page width'),
  menu: oneOf(['corner', 'footer'], 'Where the menu is'),
});
