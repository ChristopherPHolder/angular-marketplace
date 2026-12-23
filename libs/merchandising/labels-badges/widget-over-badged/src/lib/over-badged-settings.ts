import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOverBadgedOptions } from './over-badged-options';

/** What the studio asks about “Over badged”. */
export const overbadgedSettings = widgetSettings(readOverBadgedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
