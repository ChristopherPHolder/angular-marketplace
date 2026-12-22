import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTaxEstimateOptions } from './tax-estimate-options';

/** What the studio asks about “Tax estimate”. */
export const taxestimateSettings = widgetSettings(readTaxEstimateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Price with tax at first',
    type: 'number',
    min: 10,
    max: 5000,
  },
  {
    name: 'rate',
    label: 'Tax where you live at first',
    type: 'number',
    min: 0,
    max: 27,
  },
]);
