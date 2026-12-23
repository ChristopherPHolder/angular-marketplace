import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResponseRateOptions } from './response-rate-options';

/** What the studio asks about “Response rate”. */
export const responserateSettings = widgetSettings(readResponseRateOptions, [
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
