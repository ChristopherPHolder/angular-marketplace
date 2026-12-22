import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TABS_OPTIONS = defineOptions({
  tabsAt: oneOf(['top', 'bottom'], 'Where the tabs are on phones'),
  side: oneOf(
    ['beside', 'below'],
    'Where the extra part goes on large screens',
  ),
});
