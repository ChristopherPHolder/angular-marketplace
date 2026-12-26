import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readImpressionsChartOptions } from './impressions-chart-options';

/** What the studio asks about “Impressions chart”. */
export const impressionsChartSettings = widgetSettings(
  readImpressionsChartOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['impressions', 'position', 'click-rate']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
