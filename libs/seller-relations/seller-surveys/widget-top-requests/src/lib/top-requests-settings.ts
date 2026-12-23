import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTopRequestsOptions } from './top-requests-options';

/** What the studio asks about “Top requests”. */
export const toprequestsSettings = widgetSettings(readTopRequestsOptions, [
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
