import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLargeExportsOptions } from './large-exports-options';

/** What the studio asks about “Large exports”. */
export const largeexportsSettings = widgetSettings(readLargeExportsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'export', label: 'Export', type: 'text', required: true },
      { name: 'size', label: 'Size', type: 'text', required: true },
      { name: 'took', label: 'Took', type: 'text', required: true },
    ],
  },
]);
