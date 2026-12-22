import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpeningOptions } from './opening-options';

/** What the studio asks about “Opening”. */
export const openingSettings = widgetSettings(readOpeningOptions, [
  { name: 'heading', label: 'Title of the page', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  { name: 'picture', label: 'Address of the picture', type: 'text' },
  { name: 'shows', label: 'What one sees on it', type: 'text' },
  {
    name: 'links',
    label: 'Buttons',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'path', label: 'Leads to', type: 'text', required: true },
    ],
  },
]);
