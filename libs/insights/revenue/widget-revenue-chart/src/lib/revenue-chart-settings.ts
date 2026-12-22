import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRevenueChartOptions } from './revenue-chart-options';

/** What the studio asks about “Revenue chart”. */
export const revenuechartSettings = widgetSettings(readRevenueChartOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'metric',
    label: 'Which number',
    type: 'choice',
    options: toOptions(['revenue', 'orders', 'refunds']),
  },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
