import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLateArrivalsOptions } from './late-arrivals-options';

/** What the studio asks about “Late arrivals”. */
export const latearrivalsSettings = widgetSettings(readLateArrivalsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'file', label: 'File', type: 'text', required: true },
      { name: 'due', label: 'Due', type: 'text', required: true },
      { name: 'arrived', label: 'Arrived', type: 'text', required: true },
    ],
  },
]);
