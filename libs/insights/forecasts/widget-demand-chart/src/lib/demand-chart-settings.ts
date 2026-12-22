import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDemandChartOptions } from './demand-chart-options';

/** What the studio asks about “Demand chart”. */
export const demandchartSettings = widgetSettings(readDemandChartOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'metric',
    label: 'Which number',
    type: 'choice',
    options: toOptions(['demand', 'supply']),
  },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
