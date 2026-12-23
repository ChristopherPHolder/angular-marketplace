import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRecognisedThisMonthOptions } from './recognised-this-month-options';

/** What the studio asks about “Recognised this month”. */
export const recognisedthismonthSettings = widgetSettings(
  readRecognisedThisMonthOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
