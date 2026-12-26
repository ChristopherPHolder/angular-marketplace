import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BankMatchingStore } from '@marketplace/finance/bank-matching/data-access';
import { BANK_TRANSACTION_VIEWS } from '@marketplace/entities/bank-transaction/ui';

/** Saying which payment belongs to which invoice. */
export const routes = pagesOf(
  {
    domain: 'finance/bank-matching',
    access: 'permission',
    store: BankMatchingStore,
    views: BANK_TRANSACTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'bank-transactions',
      title: 'Bank transactions',
      intro: 'What the bank sent that nothing is matched to yet.',
      always: { status: 'new' },
    },
    {
      page: 'ask',
      name: 'match-a-payment',
      title: 'Match a payment',
      intro: 'Name the invoice a payment belongs to.',
      submit: 'Match it',
      done: 'Matched. The invoice is marked as paid.',
      steps: [
        {
          name: 'Payment',
          schema: {
            fields: [
              {
                name: 'whoPaid',
                label: 'Who paid?',
                type: 'text',
                required: true,
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'dayArrived',
                label: 'Day it arrived',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Invoice',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              {
                name: 'ifNotFull',
                label: 'What if it is not the full amount?',
                type: 'choice',
                options: toOptions([
                  'Keep the rest open',
                  'Write off the rest',
                  'Ask the customer',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
