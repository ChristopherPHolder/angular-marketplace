import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingDocumentsOptions } from './missing-documents-options';

/** What the studio asks about “Missing documents”. */
export const missingdocumentsSettings = widgetSettings(
  readMissingDocumentsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
