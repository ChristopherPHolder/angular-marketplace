import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceZonesOptions } from './price-zones-options';

/** What the studio asks about “Price zones”. */
export const pricezonesSettings = widgetSettings(readPriceZonesOptions, [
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
