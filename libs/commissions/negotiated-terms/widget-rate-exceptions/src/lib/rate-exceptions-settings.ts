import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRateExceptionsOptions } from './rate-exceptions-options';

/** What the studio asks about “Rate exceptions”. */
export const rateexceptionsSettings = widgetSettings(
  readRateExceptionsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'seller', label: 'Seller', type: 'text', required: true },
        { name: 'rate', label: 'Rate', type: 'text', required: true },
        { name: 'until', label: 'Until', type: 'text', required: true },
      ],
    },
  ],
);
