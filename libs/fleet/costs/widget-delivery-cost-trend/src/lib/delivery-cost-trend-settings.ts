import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDeliveryCostTrendOptions } from './delivery-cost-trend-options';

/** What the studio asks about “Delivery cost trend”. */
export const deliveryCostTrendSettings = widgetSettings(
  readDeliveryCostTrendOptions,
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
