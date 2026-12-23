import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShipmentsWithBrokerOptions } from './shipments-with-broker-options';

/** What the studio asks about “Shipments with broker”. */
export const shipmentswithbrokerSettings = widgetSettings(
  readShipmentsWithBrokerOptions,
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
