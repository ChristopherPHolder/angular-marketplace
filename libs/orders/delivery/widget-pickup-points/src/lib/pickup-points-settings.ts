import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPickupPointsOptions } from './pickup-points-options';

/** What the studio asks about “Pickup points”. */
export const pickupPointsSettings = widgetSettings(readPickupPointsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'spots',
    label: 'Pickup points',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'latitude', label: 'Latitude', type: 'number', required: true },
      { name: 'longitude', label: 'Longitude', type: 'number', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
