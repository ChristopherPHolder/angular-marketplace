import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPackageUsageOptions } from './package-usage-options';

/** What the studio asks about “Package usage”. */
export const packageusageSettings = widgetSettings(readPackageUsageOptions, [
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
