import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTopConflictOptions } from './top-conflict-options';

/** What the studio asks about “Top conflict”. */
export const topconflictSettings = widgetSettings(readTopConflictOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Points',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
