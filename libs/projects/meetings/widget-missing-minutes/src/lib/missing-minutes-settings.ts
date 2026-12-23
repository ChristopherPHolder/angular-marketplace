import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingMinutesOptions } from './missing-minutes-options';

/** What the studio asks about “Missing minutes”. */
export const missingminutesSettings = widgetSettings(
  readMissingMinutesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
