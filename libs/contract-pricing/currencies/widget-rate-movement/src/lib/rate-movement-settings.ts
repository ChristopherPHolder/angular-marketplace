import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRateMovementOptions } from './rate-movement-options';

/** What the studio asks about “Rate movement”. */
export const ratemovementSettings = widgetSettings(readRateMovementOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Price in home currency at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  {
    name: 'change',
    label: 'Rate change in % at first',
    type: 'number',
    min: -20,
    max: 20,
  },
]);
