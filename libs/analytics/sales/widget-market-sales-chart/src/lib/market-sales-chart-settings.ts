import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMarketSalesChartOptions } from './market-sales-chart-options';

/** What the studio asks about “Market sales chart”. */
export const marketSalesChartSettings = widgetSettings(
  readMarketSalesChartOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['revenue', 'orders', 'average-order']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
