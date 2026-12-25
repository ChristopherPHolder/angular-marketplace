import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readViewingReminderOptions } from './viewing-reminder-options';

/** What the studio asks about “Viewing reminder”. */
export const viewingReminderSettings = widgetSettings(
  readViewingReminderOptions,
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
