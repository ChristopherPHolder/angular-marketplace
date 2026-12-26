import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
import { BANK_TRANSACTION_VIEWS } from '@marketplace/entities/bank-transaction/ui';

/** Bank lines and payments, matched up. */
export const routes = pagesOf(
  {
    domain: 'commissions/reconciliation',
    access: 'permission',
    store: ReconciliationStore,
    views: BANK_TRANSACTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'provider-transactions',
      title: 'Provider transactions',
      intro: 'Every line from banks and payment providers.',
    },
    {
      page: 'detail',
      name: 'transaction-match',
      title: 'Transaction match',
    },
    {
      page: 'ask',
      name: 'match-by-hand',
      title: 'Match by hand',
      intro: 'When the reference is mangled, you decide.',
      submit: 'Match them',
      done: 'The line and the payment belong together now.',
      steps: [
        {
          name: 'Pair',
          schema: {
            fields: [
              {
                name: 'bankLineReference',
                label: 'Bank line reference',
                type: 'text',
                required: true,
              },
              {
                name: 'paymentReference',
                label: 'Payment reference',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Difference',
          schema: {
            fields: [
              {
                name: 'explainAnyDifference',
                label: 'Explain any difference',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'unmatched-money',
      title: 'Unmatched money',
      intro: 'What arrived or left that nobody can explain yet.',
    },
    {
      page: 'ask',
      name: 'import-a-settlement-file',
      title: 'Import a settlement file',
      intro:
        'Bring in the provider’s daily file when it didn’t arrive by itself.',
      submit: 'Import the file',
      done: 'The file is being read. Matches appear as they are found.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'provider',
                label: 'Provider',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Card acquirer',
                  'Bank',
                  'Wallet service',
                  'Installment partner',
                ]),
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'settlementDate',
                label: 'Settlement date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
