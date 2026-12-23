import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNewRevenueOptions } from './new-revenue-options';

/** What the studio asks about “New revenue”. */
export const newrevenueSettings = widgetSettings(readNewRevenueOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Points',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
