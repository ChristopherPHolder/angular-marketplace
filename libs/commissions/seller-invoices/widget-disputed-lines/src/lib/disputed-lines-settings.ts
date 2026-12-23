import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDisputedLinesOptions } from './disputed-lines-options';

/** What the studio asks about “Disputed lines”. */
export const disputedlinesSettings = widgetSettings(readDisputedLinesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'invoice', label: 'Invoice', type: 'text', required: true },
      { name: 'line', label: 'Line', type: 'text', required: true },
      { name: 'reason', label: 'Reason', type: 'text', required: true },
    ],
  },
]);
