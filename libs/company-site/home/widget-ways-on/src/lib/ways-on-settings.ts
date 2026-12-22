import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWaysOnOptions } from './ways-on-options';

/** What the studio asks about “Ways on”. */
export const waysOnSettings = widgetSettings(readWaysOnOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  {
    name: 'ways',
    label: 'Where people can go next',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text' },
      { name: 'path', label: 'Leads to', type: 'text', required: true },
    ],
  },
]);
