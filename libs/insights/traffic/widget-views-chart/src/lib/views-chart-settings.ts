import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readViewsChartOptions } from './views-chart-options';

/** What the studio asks about “Views chart”. */
export const viewsChartSettings = widgetSettings(readViewsChartOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'metric',
    label: 'Which number',
    type: 'choice',
    options: toOptions(['views', 'visitors', 'time-on-page']),
  },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
