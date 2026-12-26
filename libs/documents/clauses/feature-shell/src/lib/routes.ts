import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ClausesStore } from '@marketplace/documents/clauses/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Wordings that were checked once and can be used again. */
export const routes = pagesOf(
  {
    domain: 'documents/clauses',
    access: 'signed-in',
    store: ClausesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'clauses',
      title: 'Clauses',
      intro: 'Approved wordings for the parts every contract needs.',
    },
    {
      page: 'ask',
      name: 'clause-editor',
      title: 'Clause editor',
      intro: 'One part of a contract, written so anybody understands it.',
      submit: 'Save the wording',
      done: 'The wording is saved. A lawyer looks at it before anybody uses it.',
      steps: [
        {
          name: 'Clause',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'belongs',
                label: 'Belongs to',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Payment',
                  'Delivery',
                  'Liability',
                  'Ending',
                  'Privacy',
                ]),
              },
            ],
          },
        },
        {
          name: 'Text',
          schema: {
            fields: [
              {
                name: 'wording',
                label: 'Wording',
                type: 'long-text',
                required: true,
              },
              { name: 'whenUse', label: 'When to use it', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
