import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceAdviceOptions } from './price-advice-options';

/** What the studio asks about “Price advice”. */
export const priceadviceSettings = widgetSettings(readPriceAdviceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Your price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  {
    name: 'cut',
    label: 'Reduce by % at first',
    type: 'number',
    min: 0,
    max: 50,
  },
  { name: 'fee', label: 'Fee in % at first', type: 'number', min: 0, max: 30 },
]);
