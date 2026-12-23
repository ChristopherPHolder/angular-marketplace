import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingDataOptions } from './missing-data-options';

/** What the studio asks about “Missing data”. */
export const missingdataSettings = widgetSettings(readMissingDataOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'there', label: 'There', type: 'yes-no', required: true },
    ],
  },
]);
