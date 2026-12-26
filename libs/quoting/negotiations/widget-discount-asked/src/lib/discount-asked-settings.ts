import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDiscountAskedOptions } from './discount-asked-options';

/** What the studio asks about “Discount asked”. */
export const discountAskedSettings = widgetSettings(readDiscountAskedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'total',
    label: 'Offer total at first',
    type: 'number',
    min: 1,
    max: 1000000,
  },
  {
    name: 'discount',
    label: 'Discount asked in % at first',
    type: 'number',
    min: 0,
    max: 60,
  },
]);
