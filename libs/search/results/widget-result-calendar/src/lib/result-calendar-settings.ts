import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultCalendarOptions } from './result-calendar-options';

/** What the studio asks about “Result calendar”. */
export const resultCalendarSettings = widgetSettings(
  readResultCalendarOptions,
  [
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
