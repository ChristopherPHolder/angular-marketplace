import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ScanningStore } from '@marketplace/documents/scanning/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Turning paper into files. */
export const routes = pagesOf(
  {
    domain: 'documents/scanning',
    access: 'signed-in',
    store: ScanningStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'ask',
      name: 'scan-papers',
      title: 'Scan papers',
      intro: 'Take a picture or send a file, several at once is fine.',
      submit: 'Upload',
      done: 'They are uploaded. We read them and sort what we can.',
      steps: [
        {
          name: 'Files',
          schema: {
            fields: [
              {
                name: 'linkScans',
                label: 'Link to the scans',
                type: 'link',
                required: true,
              },
              {
                name: 'manyPages',
                label: 'How many pages',
                type: 'number',
                min: 1,
                max: 500,
              },
            ],
          },
        },
        {
          name: 'Help us sort',
          schema: {
            fields: [
              {
                name: 'areThey',
                label: 'What are they?',
                type: 'choice',
                options: toOptions([
                  'Invoices',
                  'Contracts',
                  'Letters',
                  'A mix',
                ]),
              },
              { name: 'dateThem', label: 'Date on them', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'sort-papers',
      title: 'Sort papers',
      intro: 'What was scanned and still needs a kind and a name.',
    },
  ],
);
