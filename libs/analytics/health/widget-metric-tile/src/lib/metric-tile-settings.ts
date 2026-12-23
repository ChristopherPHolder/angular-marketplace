import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMetricTileOptions } from './metric-tile-options';

/** What the studio asks about “Metric tile”. */
export const metrictileSettings = widgetSettings(readMetricTileOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
