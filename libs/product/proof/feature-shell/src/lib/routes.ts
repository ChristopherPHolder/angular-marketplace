import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProofStore } from '@marketplace/product/proof/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Showing that something is genuine. */
export const routes = pagesOf(
  {
    domain: 'product/proof',
    store: ProofStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'detail',
      name: 'certificate',
      title: 'Certificate',
    },
    {
      page: 'ask',
      name: 'ask-for-a-check',
      title: 'Ask for a check',
      intro: 'An independent specialist looks at it before you pay.',
      submit: 'Order the check',
      done: 'We asked a specialist. The result comes within a week.',
      about: 'listing',
      steps: [
        {
          name: 'The check',
          schema: {
            fields: [
              {
                name: 'shouldBeChecked',
                label: 'What should be checked?',
                type: 'choice',
                required: true,
                options: toOptions(['Genuine', 'Condition', 'Both']),
              },
              {
                name: 'makesUnsure',
                label: 'What makes you unsure?',
                type: 'long-text',
              },
              {
                name: 'byWhenNeed',
                label: 'By when do you need it?',
                type: 'date',
              },
            ],
          },
        },
        {
          name: 'Where to reach you',
          schema: {
            fields: [
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                autocomplete: 'tel',
              },
            ],
          },
        },
      ],
    },
  ],
);
