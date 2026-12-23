import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCapacityLeftOptions } from './capacity-left-options';

/** What the studio asks about “Capacity left”. */
export const capacityleftSettings = widgetSettings(readCapacityLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
