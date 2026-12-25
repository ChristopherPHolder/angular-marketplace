import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTextTableOptions } from './text-table-options';

/** What the studio asks about “Text table”. */
export const textTableSettings = widgetSettings(readTextTableOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'columns',
    label: 'Names of the columns',
    type: 'long-text',
    help: 'One per line',
  },
  {
    name: 'rows',
    label: 'Rows, with | between the columns',
    type: 'long-text',
    help: 'One per line',
  },
]);
