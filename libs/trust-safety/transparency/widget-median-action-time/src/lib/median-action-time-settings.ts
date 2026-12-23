import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMedianActionTimeOptions } from './median-action-time-options';

/** What the studio asks about “Median action time”. */
export const medianactiontimeSettings = widgetSettings(
  readMedianActionTimeOptions,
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
