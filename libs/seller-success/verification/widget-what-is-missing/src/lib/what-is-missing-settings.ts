import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhatIsMissingOptions } from './what-is-missing-options';

/** What the studio asks about “What is missing”. */
export const whatismissingSettings = widgetSettings(readWhatIsMissingOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
