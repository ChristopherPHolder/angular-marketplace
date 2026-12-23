import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCapacityGapOptions } from './capacity-gap-options';

/** What the studio asks about “Capacity gap”. */
export const capacitygapSettings = widgetSettings(readCapacityGapOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
