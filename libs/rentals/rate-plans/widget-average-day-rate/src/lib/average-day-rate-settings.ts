import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAverageDayRateOptions } from './average-day-rate-options';

/** What the studio asks about “Average day rate”. */
export const averagedayrateSettings = widgetSettings(
  readAverageDayRateOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
