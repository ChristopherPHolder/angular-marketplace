import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShareMenuOptions } from './share-menu-options';

/** What the studio asks about “Share menu”. */
export const shareMenuSettings = widgetSettings(readShareMenuOptions, [
  { name: 'text', label: 'What goes with the link', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
