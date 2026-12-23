import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLiftTodayOptions } from './lift-today-options';

/** What the studio asks about “Lift today”. */
export const lifttodaySettings = widgetSettings(readLiftTodayOptions, [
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
]);
