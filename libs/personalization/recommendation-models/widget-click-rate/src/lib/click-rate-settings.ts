import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClickRateOptions } from './click-rate-options';

/** What the studio asks about “Click rate”. */
export const clickrateSettings = widgetSettings(readClickRateOptions, [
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
