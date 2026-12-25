import { pagesOf } from '@marketplace/core/kinds/feature';
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Rentals that last months, with a contract. */
export const routes = pagesOf(
  {
    domain: 'rentals/long-term',
    access: 'signed-in',
    store: LongTermStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rental-agreements',
      title: 'Rental agreements',
      intro: 'Agreements running now and those about to end.',
    },
    {
      page: 'detail',
      name: 'rental-agreement',
      title: 'Rental agreement',
    },
    {
      page: 'create',
      name: 'draft-a-long-rental',
      title: 'Draft a long rental',
      intro: 'Write down the terms before anybody signs.',
      submit: 'Save the draft',
      done: 'The draft is saved.',
    },
    {
      page: 'overview',
      name: 'agreement-value',
      title: 'Agreement value',
      intro: 'What the agreements bring each month, and when they end.',
      notes: [
        {
          heading: 'Renewals',
          text: 'Talk to the renter two months before the end. Later, they have usually decided.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'swap-an-asset',
      title: 'Swap an asset',
      intro: 'Replace the asset in a running agreement with another one.',
      submit: 'Request the swap',
      done: 'We arrange the exchange and tell you the day.',
      steps: [
        {
          name: 'Swap',
          schema: {
            fields: [
              {
                name: 'agreementNumber',
                label: 'Agreement number',
                type: 'text',
                required: true,
              },
              {
                name: 'assetReturn',
                label: 'Asset to return',
                type: 'text',
                required: true,
              },
              {
                name: 'replacementWanted',
                label: 'Replacement wanted',
                type: 'text',
                required: true,
              },
              { name: 'preferredDay', label: 'Preferred day', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
