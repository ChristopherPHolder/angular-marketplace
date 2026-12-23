import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTopConsumerOptions } from './top-consumer-options';

/** What the studio asks about “Top consumer”. */
export const topconsumerSettings = widgetSettings(readTopConsumerOptions, [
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
