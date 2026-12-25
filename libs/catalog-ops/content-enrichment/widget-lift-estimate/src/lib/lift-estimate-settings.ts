import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLiftEstimateOptions } from './lift-estimate-options';

/** What the studio asks about “Lift estimate”. */
export const liftEstimateSettings = widgetSettings(readLiftEstimateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'views',
    label: 'Views a month at first',
    type: 'number',
    min: 100,
    max: 1000000,
  },
  {
    name: 'rate',
    label: 'Sales per hundred views at first',
    type: 'number',
    min: 0,
    max: 20,
  },
  {
    name: 'lift',
    label: 'Expected lift in % at first',
    type: 'number',
    min: 0,
    max: 100,
  },
]);
