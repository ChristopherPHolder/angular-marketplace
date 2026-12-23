import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOptInTrendOptions } from './opt-in-trend-options';

/** What the studio asks about “Opt in trend”. */
export const optintrendSettings = widgetSettings(readOptInTrendOptions, [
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
