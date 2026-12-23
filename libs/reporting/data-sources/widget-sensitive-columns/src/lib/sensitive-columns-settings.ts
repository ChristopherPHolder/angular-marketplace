import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSensitiveColumnsOptions } from './sensitive-columns-options';

/** What the studio asks about “Sensitive columns”. */
export const sensitivecolumnsSettings = widgetSettings(
  readSensitiveColumnsOptions,
  [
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
  ],
);
