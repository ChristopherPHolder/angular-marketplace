import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBurstsDetectedOptions } from './bursts-detected-options';

/** What the studio asks about “Bursts detected”. */
export const burstsdetectedSettings = widgetSettings(
  readBurstsDetectedOptions,
  [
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
  ],
);
