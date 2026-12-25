import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuaranteesStore } from '@marketplace/treasury/guarantees/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Promises a bank makes on our behalf. */
export const routes = pagesOf(
  {
    domain: 'treasury/guarantees',
    access: 'permission',
    store: GuaranteesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'bank-guarantees',
      title: 'Bank guarantees',
      intro: 'Guarantees issued and their end dates.',
    },
    {
      page: 'detail',
      name: 'bank-guarantee',
      title: 'Bank guarantee',
    },
    {
      page: 'ask',
      name: 'request-a-guarantee',
      title: 'Request a guarantee',
      intro: 'Ask a bank to stand behind an obligation.',
      submit: 'Ask the bank',
      done: 'The request is sent.',
      steps: [
        {
          name: 'Guarantee',
          schema: {
            fields: [
              {
                name: 'beneficiary',
                label: 'Beneficiary',
                type: 'text',
                required: true,
              },
              {
                name: 'amountGuaranteed',
                label: 'Amount guaranteed',
                type: 'number',
                required: true,
                min: 100,
                max: 100000000,
              },
              {
                name: 'expires',
                label: 'Expires on',
                type: 'date',
                required: true,
              },
              {
                name: 'secures',
                label: 'What it secures',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'guarantee-exposure',
      title: 'Guarantee exposure',
      intro: 'How much is guaranteed in all.',
      notes: [
        {
          heading: 'Get them back',
          text: 'An expired guarantee still costs fees until it is returned.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'release-a-guarantee',
      title: 'Release a guarantee',
      intro: 'The obligation is met, so close it.',
      submit: 'Ask for release',
      done: 'The bank is asked to release it.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'guaranteeNumber',
                label: 'Guarantee number',
                type: 'text',
                required: true,
              },
              {
                name: 'obligationFulfilled',
                label: 'Obligation fulfilled',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'beneficiarysConfirmationLink',
                label: 'Beneficiary’s confirmation link',
                type: 'link',
              },
            ],
          },
        },
      ],
    },
  ],
);
