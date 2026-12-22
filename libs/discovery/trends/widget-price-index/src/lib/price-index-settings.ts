import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceIndexOptions } from './price-index-options';

/** What the studio asks about “Price index”. */
export const priceindexSettings = widgetSettings(readPriceIndexOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Months',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
