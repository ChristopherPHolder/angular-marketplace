import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPurposesMissingOptions } from './purposes-missing-options';

/** What the studio asks about “Purposes missing”. */
export const purposesmissingSettings = widgetSettings(
  readPurposesMissingOptions,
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
