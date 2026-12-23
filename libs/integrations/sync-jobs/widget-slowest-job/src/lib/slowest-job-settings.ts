import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSlowestJobOptions } from './slowest-job-options';

/** What the studio asks about “Slowest job”. */
export const slowestjobSettings = widgetSettings(readSlowestJobOptions, [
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
