import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCapacityTodayOptions } from './capacity-today-options';

/** What the studio asks about “Capacity today”. */
export const capacitytodaySettings = widgetSettings(readCapacityTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
