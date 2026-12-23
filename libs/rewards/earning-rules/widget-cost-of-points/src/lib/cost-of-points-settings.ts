import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCostOfPointsOptions } from './cost-of-points-options';

/** What the studio asks about “Cost of points”. */
export const costofpointsSettings = widgetSettings(readCostOfPointsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
