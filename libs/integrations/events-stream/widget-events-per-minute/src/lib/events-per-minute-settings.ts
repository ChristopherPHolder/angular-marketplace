import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEventsPerMinuteOptions } from './events-per-minute-options';

/** What the studio asks about “Events per minute”. */
export const eventsperminuteSettings = widgetSettings(
  readEventsPerMinuteOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Points',
      type: 'rows',
      columns: [
        { name: 'label', label: 'Label', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'number', required: true },
      ],
    },
  ],
);
