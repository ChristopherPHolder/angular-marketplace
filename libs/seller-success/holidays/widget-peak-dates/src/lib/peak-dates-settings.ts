import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPeakDatesOptions } from './peak-dates-options';

/** What the studio asks about “Peak dates”. */
export const peakdatesSettings = widgetSettings(readPeakDatesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'days', label: 'Days', type: 'number', required: true },
      { name: 'note', label: 'Note', type: 'text', required: true },
    ],
  },
]);
