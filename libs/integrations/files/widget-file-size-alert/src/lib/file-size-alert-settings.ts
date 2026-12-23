import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFileSizeAlertOptions } from './file-size-alert-options';

/** What the studio asks about “File size alert”. */
export const filesizealertSettings = widgetSettings(readFileSizeAlertOptions, [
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
