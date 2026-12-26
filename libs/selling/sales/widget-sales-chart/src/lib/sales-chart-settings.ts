import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSalesChartOptions } from './sales-chart-options';

/** What the studio asks about “Sales chart”. */
export const salesChartSettings = widgetSettings(readSalesChartOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'days',
    label: 'How many days it starts with',
    type: 'choice',
    options: toOptions(['7', '30', '90']),
  },
]);
