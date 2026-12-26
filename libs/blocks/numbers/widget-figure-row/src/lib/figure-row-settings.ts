import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFigureRowOptions } from './figure-row-options';

/** What the studio asks about “Figure row”. */
export const figureRowSettings = widgetSettings(readFigureRowOptions, [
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
