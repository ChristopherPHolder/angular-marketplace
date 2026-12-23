import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readItemsDivertedOptions } from './items-diverted-options';

/** What the studio asks about “Items diverted”. */
export const itemsdivertedSettings = widgetSettings(readItemsDivertedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
