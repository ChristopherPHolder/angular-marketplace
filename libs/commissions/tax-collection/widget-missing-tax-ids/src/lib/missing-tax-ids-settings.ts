import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingTaxIdsOptions } from './missing-tax-ids-options';

/** What the studio asks about “Missing tax ids”. */
export const missingtaxidsSettings = widgetSettings(readMissingTaxIdsOptions, [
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
