import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnmetSearchesOptions } from './unmet-searches-options';

/** What the studio asks about “Unmet searches”. */
export const unmetsearchesSettings = widgetSettings(readUnmetSearchesOptions, [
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
