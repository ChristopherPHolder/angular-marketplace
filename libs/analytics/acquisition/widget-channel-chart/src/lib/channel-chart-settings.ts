import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChannelChartOptions } from './channel-chart-options';

/** What the studio asks about “Channel chart”. */
export const channelChartSettings = widgetSettings(readChannelChartOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
  { name: 'count', label: 'How many of them', type: 'number', min: 1, max: 20 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
