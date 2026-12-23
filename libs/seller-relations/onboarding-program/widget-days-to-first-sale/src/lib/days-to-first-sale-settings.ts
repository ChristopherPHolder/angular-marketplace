import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDaysToFirstSaleOptions } from './days-to-first-sale-options';

/** What the studio asks about “Days to first sale”. */
export const daystofirstsaleSettings = widgetSettings(
  readDaysToFirstSaleOptions,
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
