import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAffordablePriceOptions } from './affordable-price-options';

/** What the studio asks about “Affordable price”. */
export const affordablePriceSettings = widgetSettings(
  readAffordablePriceOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'months',
      label: 'Months at first',
      type: 'number',
      min: 6,
      max: 420,
    },
  ],
);
