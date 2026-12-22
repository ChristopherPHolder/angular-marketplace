import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceHistogramOptions } from './price-histogram-options';

/** What the studio asks about “Price histogram”. */
export const pricehistogramSettings = widgetSettings(
  readPriceHistogramOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
