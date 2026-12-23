import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPreviewRowsOptions } from './preview-rows-options';

/** What the studio asks about “Preview rows”. */
export const previewrowsSettings = widgetSettings(readPreviewRowsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'region', label: 'Region', type: 'text', required: true },
      { name: 'orders', label: 'Orders', type: 'text', required: true },
      { name: 'revenue', label: 'Revenue', type: 'text', required: true },
    ],
  },
]);
