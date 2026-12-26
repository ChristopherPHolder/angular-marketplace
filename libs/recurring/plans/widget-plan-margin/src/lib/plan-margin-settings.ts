import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPlanMarginOptions } from './plan-margin-options';

/** What the studio asks about “Plan margin”. */
export const planMarginSettings = widgetSettings(readPlanMarginOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Monthly price at first',
    type: 'number',
    min: 1,
    max: 10000,
  },
  {
    name: 'cost',
    label: 'Cost per subscriber at first',
    type: 'number',
    min: 0,
    max: 10000,
  },
  {
    name: 'members',
    label: 'Subscribers at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
]);
