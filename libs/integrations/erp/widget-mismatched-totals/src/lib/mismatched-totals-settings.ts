import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMismatchedTotalsOptions } from './mismatched-totals-options';

/** What the studio asks about “Mismatched totals”. */
export const mismatchedtotalsSettings = widgetSettings(
  readMismatchedTotalsOptions,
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
