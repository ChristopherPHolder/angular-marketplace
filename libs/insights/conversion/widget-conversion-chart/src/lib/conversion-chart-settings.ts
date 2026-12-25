import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConversionChartOptions } from './conversion-chart-options';

/** What the studio asks about “Conversion chart”. */
export const conversionChartSettings = widgetSettings(
  readConversionChartOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['orders', 'bag-adds', 'conversion']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
