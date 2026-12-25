import { pagesOf } from '@marketplace/core/kinds/feature';
import { NegotiationStore } from '@marketplace/documents/negotiation/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Agreeing on the wording together. */
export const routes = pagesOf(
  {
    domain: 'documents/negotiation',
    access: 'signed-in',
    store: NegotiationStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'detail',
      name: 'negotiation',
      title: 'Negotiation',
    },
    {
      page: 'ask',
      name: 'suggest-a-change',
      title: 'Suggest a change',
      intro: 'Show the old words, write yours, and say why.',
      submit: 'Suggest it',
      done: 'Your suggestion is sent. The other side sees it next to the old words.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'whichPart',
                label: 'Which part?',
                type: 'text',
                required: true,
              },
              {
                name: 'wording',
                label: 'Your wording',
                type: 'long-text',
                required: true,
              },
              { name: 'why', label: 'Why?', type: 'long-text', required: true },
              {
                name: 'condition',
                label: 'It is a condition for you',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
