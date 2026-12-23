import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDocumentRequestsOptions } from './document-requests-options';

/** What the studio asks about “Document requests”. */
export const documentrequestsSettings = widgetSettings(
  readDocumentRequestsOptions,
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
