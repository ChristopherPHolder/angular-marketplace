import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFalseAlarmsOptions } from './false-alarms-options';

/** What the studio asks about “False alarms”. */
export const falsealarmsSettings = widgetSettings(readFalseAlarmsOptions, [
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
