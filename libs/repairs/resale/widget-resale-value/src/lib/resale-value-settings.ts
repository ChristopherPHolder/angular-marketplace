import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResaleValueOptions } from './resale-value-options';

/** What the studio asks about “Resale value”. */
export const resaleValueSettings = widgetSettings(readResaleValueOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Price of a new one at first',
    type: 'number',
    min: 20,
    max: 5000,
  },
  {
    name: 'share',
    label: 'Value for its grade at first',
    type: 'number',
    min: 10,
    max: 90,
  },
  {
    name: 'parts',
    label: 'Spare parts at first',
    type: 'number',
    min: 0,
    max: 1000,
  },
  {
    name: 'hours',
    label: 'Hours of work at first',
    type: 'number',
    min: 0,
    max: 20,
  },
  {
    name: 'rate',
    label: 'Cost of an hour at first',
    type: 'number',
    min: 10,
    max: 150,
  },
]);
