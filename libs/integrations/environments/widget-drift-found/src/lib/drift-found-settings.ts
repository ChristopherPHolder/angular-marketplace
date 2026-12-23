import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDriftFoundOptions } from './drift-found-options';

/** What the studio asks about “Drift found”. */
export const driftfoundSettings = widgetSettings(readDriftFoundOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'there', label: 'There', type: 'yes-no', required: true },
    ],
  },
]);
