import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const TABS_OPTIONS = defineOptions({
  position: oneOf({ top: 'Above', side: 'Beside' }, 'Place of the tabs'),
  look: oneOf({ underline: 'Underlined', filled: 'Filled' }, 'Look'),
  activate: oneOf(
    { automatic: 'At once', manual: 'After pressing Enter' },
    'Open a tab with the arrow keys',
  ),
});
