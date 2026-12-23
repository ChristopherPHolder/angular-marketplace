import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextThresholdOptions } from './next-threshold-options';

/** What the studio asks about “Next threshold”. */
export const nextthresholdSettings = widgetSettings(readNextThresholdOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'from', label: 'From', type: 'number', required: true },
      { name: 'rate', label: 'Rate', type: 'number', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
    ],
  },
]);
