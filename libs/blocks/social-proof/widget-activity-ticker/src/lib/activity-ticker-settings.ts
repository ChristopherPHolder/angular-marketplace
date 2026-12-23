import { widgetSettings } from '@marketplace/core/widgets/util';
import { readActivityTickerOptions } from './activity-ticker-options';

/** What the studio asks about “Activity ticker”. */
export const activitytickerSettings = widgetSettings(
  readActivityTickerOptions,
  [
    { name: 'title', label: 'What it is about', type: 'text' },
    {
      name: 'seconds',
      label: 'Seconds for one round',
      type: 'number',
      min: 20,
      max: 180,
    },
  ],
);
