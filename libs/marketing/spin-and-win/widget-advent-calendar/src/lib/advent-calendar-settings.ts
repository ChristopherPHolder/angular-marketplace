import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAdventCalendarOptions } from './advent-calendar-options';

/** What the studio asks about “Advent calendar”. */
export const adventcalendarSettings = widgetSettings(
  readAdventCalendarOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
