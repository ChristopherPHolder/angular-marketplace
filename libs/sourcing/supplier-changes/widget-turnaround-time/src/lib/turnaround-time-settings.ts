import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTurnaroundTimeOptions } from './turnaround-time-options';

/** What the studio asks about “Turnaround time”. */
export const turnaroundTimeSettings = widgetSettings(
  readTurnaroundTimeOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'waiting',
      label: 'Changes waiting at first',
      type: 'number',
      min: 0,
      max: 500,
    },
    {
      name: 'perDay',
      label: 'Checked a day at first',
      type: 'number',
      min: 1,
      max: 100,
    },
  ],
);
