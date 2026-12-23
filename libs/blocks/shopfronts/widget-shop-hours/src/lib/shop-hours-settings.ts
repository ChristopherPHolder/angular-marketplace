import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShopHoursOptions } from './shop-hours-options';

/** What the studio asks about “Shop hours”. */
export const shophoursSettings = widgetSettings(readShopHoursOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'days', label: 'Days', type: 'text', required: true },
      { name: 'hours', label: 'Hours', type: 'text', required: true },
    ],
  },
]);
