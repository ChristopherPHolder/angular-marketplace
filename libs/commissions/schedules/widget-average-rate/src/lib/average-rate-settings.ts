import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAverageRateOptions } from './average-rate-options';

/** What the studio asks about “Average rate”. */
export const averagerateSettings = widgetSettings(readAverageRateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'rate', label: 'Rate', type: 'text', required: true },
      { name: 'since', label: 'Since', type: 'text', required: true },
    ],
  },
]);
