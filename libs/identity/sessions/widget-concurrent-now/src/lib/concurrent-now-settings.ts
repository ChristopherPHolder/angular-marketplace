import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConcurrentNowOptions } from './concurrent-now-options';

/** What the studio asks about “Concurrent now”. */
export const concurrentnowSettings = widgetSettings(readConcurrentNowOptions, [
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
