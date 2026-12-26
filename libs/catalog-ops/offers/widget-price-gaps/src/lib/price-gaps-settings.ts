import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceGapsOptions } from './price-gaps-options';

/** What the studio asks about “Price gaps”. */
export const priceGapsSettings = widgetSettings(readPriceGapsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'ours',
    label: 'Our price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  {
    name: 'best',
    label: 'Cheapest price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
]);
