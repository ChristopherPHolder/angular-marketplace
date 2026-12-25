import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAvailabilityCalendarOptions } from './availability-calendar-options';

/** What the studio asks about “Availability calendar”. */
export const availabilityCalendarSettings = widgetSettings(
  readAvailabilityCalendarOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'attribute',
      label: 'Attribute that holds the taken days',
      type: 'text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
