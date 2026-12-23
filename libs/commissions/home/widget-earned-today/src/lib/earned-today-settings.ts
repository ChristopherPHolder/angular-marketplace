import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEarnedTodayOptions } from './earned-today-options';

/** What the studio asks about “Earned today”. */
export const earnedtodaySettings = widgetSettings(readEarnedTodayOptions, [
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
