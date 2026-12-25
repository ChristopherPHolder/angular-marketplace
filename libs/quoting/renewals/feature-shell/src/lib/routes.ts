import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RenewalsStore } from '@marketplace/quoting/renewals/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Contracts that come up for renewal. */
export const routes = pagesOf(
  {
    domain: 'quoting/renewals',
    access: 'permission',
    store: RenewalsStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'upcoming-renewals',
      title: 'Upcoming renewals',
      intro: 'Contracts ending soon, with their owner.',
    },
    {
      page: 'detail',
      name: 'renewal-file',
      title: 'Renewal file',
    },
    {
      page: 'ask',
      name: 'prepare-a-renewal',
      title: 'Prepare a renewal',
      intro: 'Start early enough to talk, not to panic.',
      submit: 'Prepare it',
      done: 'A renewal quote is drafted.',
      steps: [
        {
          name: 'Renewal',
          schema: {
            fields: [
              {
                name: 'contractNumber',
                label: 'Contract number',
                type: 'text',
                required: true,
              },
              {
                name: 'termMonths',
                label: 'Term in months',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
              {
                name: 'priceChangePercent',
                label: 'Price change in percent',
                type: 'number',
                min: -30,
                max: 50,
              },
              {
                name: 'sendBy',
                label: 'Send by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'renewal-rate',
      title: 'Renewal rate',
      intro: 'How many customers stay, and why others leave.',
      views: QUOTE_VIEWS,
      all: 'quotes',
      notes: [
        {
          heading: 'Ninety days',
          text: 'Begin the conversation three months before the end.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-a-churn-reason',
      title: 'Record a churn reason',
      intro: 'Note why a customer did not renew.',
      submit: 'Save the reason',
      done: 'Saved. It shows up in the renewal figures.',
      steps: [
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'contractNumber',
                label: 'Contract number',
                type: 'text',
                required: true,
              },
              {
                name: 'mainReason',
                label: 'Main reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Price',
                  'Product fit',
                  'Service',
                  'Competitor',
                  'No longer needed',
                ]),
              },
              { name: 'details', label: 'Details', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
