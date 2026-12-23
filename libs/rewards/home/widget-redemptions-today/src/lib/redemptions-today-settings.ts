import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRedemptionsTodayOptions } from './redemptions-today-options';

/** What the studio asks about “Redemptions today”. */
export const redemptionstodaySettings = widgetSettings(
  readRedemptionsTodayOptions,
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
