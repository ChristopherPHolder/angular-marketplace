import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListTotalOptions } from './list-total-options';

/** What the studio asks about “List total”. */
export const listTotalSettings = widgetSettings(readListTotalOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'items',
    label: 'Items on the list at first',
    type: 'number',
    min: 1,
    max: 200,
  },
  {
    name: 'price',
    label: 'Average price at first',
    type: 'number',
    min: 1,
    max: 5000,
  },
]);
