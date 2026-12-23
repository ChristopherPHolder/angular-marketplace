import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSourcePopularityOptions } from './source-popularity-options';

/** What the studio asks about “Source popularity”. */
export const sourcepopularitySettings = widgetSettings(
  readSourcePopularityOptions,
  [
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
  ],
);
