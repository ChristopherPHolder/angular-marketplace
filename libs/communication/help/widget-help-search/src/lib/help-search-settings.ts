import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHelpSearchOptions } from './help-search-options';

/** What the studio asks about “Help search”. */
export const helpSearchSettings = widgetSettings(readHelpSearchOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'known',
    label: 'What fits',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'note', label: 'Note', type: 'text', required: true },
    ],
  },
  { name: 'question', label: 'What it asks', type: 'text' },
  {
    name: 'examples',
    label: 'Examples to try',
    type: 'rows',
    columns: [{ name: 'text', label: 'Text', type: 'text', required: true }],
  },
]);
