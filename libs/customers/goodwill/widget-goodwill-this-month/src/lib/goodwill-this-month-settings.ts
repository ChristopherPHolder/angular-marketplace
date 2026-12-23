import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGoodwillThisMonthOptions } from './goodwill-this-month-options';

/** What the studio asks about “Goodwill this month”. */
export const goodwillthismonthSettings = widgetSettings(
  readGoodwillThisMonthOptions,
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
