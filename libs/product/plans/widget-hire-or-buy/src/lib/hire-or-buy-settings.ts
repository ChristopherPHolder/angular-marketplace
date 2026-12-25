import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHireOrBuyOptions } from './hire-or-buy-options';

/** What the studio asks about “Hire or buy”. */
export const hireOrBuySettings = widgetSettings(readHireOrBuyOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'plans',
    label: 'Offers',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
      { name: 'includes', label: 'Includes', type: 'text', required: true },
    ],
  },
]);
