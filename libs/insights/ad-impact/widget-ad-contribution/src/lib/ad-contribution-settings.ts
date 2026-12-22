import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAdContributionOptions } from './ad-contribution-options';

/** What the studio asks about “Ad contribution”. */
export const adcontributionSettings = widgetSettings(
  readAdContributionOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['ad-orders', 'ad-spend']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
