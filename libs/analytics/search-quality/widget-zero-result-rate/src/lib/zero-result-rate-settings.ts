import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readZeroResultRateOptions } from './zero-result-rate-options';

/** What the studio asks about “Zero result rate”. */
export const zeroresultrateSettings = widgetSettings(
  readZeroResultRateOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
