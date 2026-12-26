import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountDocumentsStore } from '@marketplace/organization/account-documents/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Company papers kept with the account. */
export const routes = pagesOf(
  {
    domain: 'organization/account-documents',
    access: 'signed-in',
    store: AccountDocumentsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'company-documents',
      title: 'Company documents',
      intro: 'Contracts, certificates and reports on file.',
    },
    {
      page: 'detail',
      name: 'company-document',
      title: 'Company document',
    },
    {
      page: 'create',
      name: 'file-a-company-document',
      title: 'File a company document',
      intro: 'Keep an important paper where others find it.',
      submit: 'File it',
      done: 'Filed. Colleagues with access can read it.',
    },
    {
      page: 'overview',
      name: 'document-completeness',
      title: 'Document completeness',
      intro: 'Which expected papers are on file and which are missing.',
      notes: [
        {
          heading: 'Check yearly',
          text: 'Old copies of policies cause real confusion.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'request-a-document',
      title: 'Request a document',
      intro: 'Ask for a paper you cannot find.',
      submit: 'Request it',
      done: 'Your request is sent.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'whichDocument',
                label: 'Which document?',
                type: 'text',
                required: true,
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
              { name: 'why', label: 'Why?', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
