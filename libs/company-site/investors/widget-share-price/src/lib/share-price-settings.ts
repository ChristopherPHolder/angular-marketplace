import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSharePriceOptions } from './share-price-options';

/** What the studio asks about “Share price”. */
export const sharepriceSettings = widgetSettings(readSharePriceOptions, [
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
