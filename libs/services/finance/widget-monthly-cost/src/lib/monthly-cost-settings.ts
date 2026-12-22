import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMonthlyCostOptions } from './monthly-cost-options';

/** What the studio asks about “Monthly cost”. */
export const monthlyCostSettings = widgetSettings(readMonthlyCostOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'months',
    label: 'Months at first',
    type: 'number',
    min: 0,
    max: 420,
    help: '0 for what is usual at that price',
  },
  {
    name: 'down',
    label: 'Paid at once at first',
    type: 'number',
    min: 0,
    max: 90,
    unit: '%',
  },
]);
