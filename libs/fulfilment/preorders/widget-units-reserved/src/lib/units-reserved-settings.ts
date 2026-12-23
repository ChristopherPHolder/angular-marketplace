import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnitsReservedOptions } from './units-reserved-options';

/** What the studio asks about “Units reserved”. */
export const unitsreservedSettings = widgetSettings(readUnitsReservedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
