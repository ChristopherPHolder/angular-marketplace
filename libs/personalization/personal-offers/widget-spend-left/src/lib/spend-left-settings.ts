import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSpendLeftOptions } from './spend-left-options';

/** What the studio asks about “Spend left”. */
export const spendleftSettings = widgetSettings(readSpendLeftOptions, [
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
]);
