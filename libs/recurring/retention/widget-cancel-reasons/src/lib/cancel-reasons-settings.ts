import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCancelReasonsOptions } from './cancel-reasons-options';

/** What the studio asks about “Cancel reasons”. */
export const cancelreasonsSettings = widgetSettings(readCancelReasonsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'share', label: 'Share', type: 'number', required: true },
      { name: 'answer', label: 'Answer', type: 'text', required: true },
    ],
  },
]);
