import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceBoxOptions } from './price-box-options';

/** What the studio asks about “Price box”. */
export const priceboxSettings = widgetSettings(readPriceBoxOptions, [
  {
    name: 'attributes',
    label: 'Answers below the price',
    help: 'Names from the catalog, one per line.',
    type: 'long-text',
  },
  { name: 'currency', label: 'Say which currency it is', type: 'yes-no' },
  { name: 'place', label: 'Say where it is', type: 'yes-no' },
]);
