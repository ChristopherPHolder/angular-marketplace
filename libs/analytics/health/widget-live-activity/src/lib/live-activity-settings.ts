import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLiveActivityOptions } from './live-activity-options';

/** What the studio asks about “Live activity”. */
export const liveActivitySettings = widgetSettings(readLiveActivityOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'metric',
    label: 'Which number',
    type: 'choice',
    options: toOptions([
      'visitors',
      'orders',
      'new-listings',
      'open-claims',
      'revenue',
      'answer-time',
    ]),
  },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
