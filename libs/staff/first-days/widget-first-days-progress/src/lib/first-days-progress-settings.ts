import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFirstDaysProgressOptions } from './first-days-progress-options';

/** What the studio asks about “First days progress”. */
export const firstdaysprogressSettings = widgetSettings(
  readFirstDaysProgressOptions,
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
