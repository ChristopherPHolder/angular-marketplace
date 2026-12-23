import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChartBlockOptions } from './chart-block-options';

/** What the studio asks about “Chart block”. */
export const chartblockSettings = widgetSettings(readChartBlockOptions, [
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
