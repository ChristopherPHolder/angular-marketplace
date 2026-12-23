import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSuccessorGapsOptions } from './successor-gaps-options';

/** What the studio asks about “Successor gaps”. */
export const successorgapsSettings = widgetSettings(readSuccessorGapsOptions, [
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
