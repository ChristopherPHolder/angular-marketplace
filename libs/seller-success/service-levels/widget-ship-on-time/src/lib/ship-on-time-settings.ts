import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShipOnTimeOptions } from './ship-on-time-options';

/** What the studio asks about “Ship on time”. */
export const shipontimeSettings = widgetSettings(readShipOnTimeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
