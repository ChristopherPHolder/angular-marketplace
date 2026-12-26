import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextAppointmentsOptions } from './next-appointments-options';

/** What the studio asks about “Next appointments”. */
export const nextAppointmentsSettings = widgetSettings(
  readNextAppointmentsOptions,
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
