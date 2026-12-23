import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDifferenceTodayOptions } from './difference-today-options';

/** What the studio asks about “Difference today”. */
export const differencetodaySettings = widgetSettings(
  readDifferenceTodayOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'facts',
      label: 'Facts',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'text', required: true },
      ],
    },
  ],
);
