import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDeliveryEstimateOptions } from './delivery-estimate-options';

/** What the studio asks about “Delivery estimate”. */
export const deliveryestimateSettings = widgetSettings(
  readDeliveryEstimateOptions,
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
