import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSensitiveActionsOptions } from './sensitive-actions-options';

/** What the studio asks about “Sensitive actions”. */
export const sensitiveactionsSettings = widgetSettings(
  readSensitiveActionsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'who', label: 'Who', type: 'text', required: true },
        { name: 'did', label: 'Did', type: 'text', required: true },
        { name: 'when', label: 'When', type: 'text', required: true },
      ],
    },
  ],
);
