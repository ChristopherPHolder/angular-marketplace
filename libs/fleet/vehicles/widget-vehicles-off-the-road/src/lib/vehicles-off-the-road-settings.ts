import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVehiclesOffTheRoadOptions } from './vehicles-off-the-road-options';

/** What the studio asks about “Vehicles off the road”. */
export const vehiclesofftheroadSettings = widgetSettings(
  readVehiclesOffTheRoadOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
