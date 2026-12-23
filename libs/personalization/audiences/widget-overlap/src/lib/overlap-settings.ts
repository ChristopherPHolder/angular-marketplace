import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOverlapOptions } from './overlap-options';

/** What the studio asks about “Overlap”. */
export const overlapSettings = widgetSettings(readOverlapOptions, [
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
