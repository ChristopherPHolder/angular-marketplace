import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextFilingOptions } from './next-filing-options';

/** What the studio asks about “Next filing”. */
export const nextfilingSettings = widgetSettings(readNextFilingOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'country', label: 'Country', type: 'text', required: true },
      { name: 'period', label: 'Period', type: 'text', required: true },
      { name: 'due', label: 'Due', type: 'text', required: true },
    ],
  },
]);
