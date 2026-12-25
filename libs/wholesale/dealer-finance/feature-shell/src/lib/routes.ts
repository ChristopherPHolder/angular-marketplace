import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DealerFinanceStore } from '@marketplace/wholesale/dealer-finance/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What dealers owe, and how much more they may. */
export const routes = pagesOf(
  {
    domain: 'wholesale/dealer-finance',
    access: 'permission',
    store: DealerFinanceStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'dealer-accounts',
      title: 'Dealer accounts',
      intro: 'Open and overdue invoices of every dealer.',
    },
    {
      page: 'detail',
      name: 'dealer-statement',
      title: 'Dealer statement',
    },
    {
      page: 'ask',
      name: 'request-a-credit-extension',
      title: 'Request a credit extension',
      intro: 'Say how much more room you need and for how long.',
      submit: 'Ask for more credit',
      done: 'Your request is with our credit team.',
      steps: [
        {
          name: 'Amount',
          schema: {
            fields: [
              {
                name: 'additionalLimitEuro',
                label: 'Additional limit in euro',
                type: 'number',
                required: true,
                min: 500,
                max: 500000,
              },
              {
                name: 'neededUntil',
                label: 'Needed until',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'whyNeed',
                label: 'Why you need it',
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
      name: 'receivable-ageing',
      title: 'Receivable ageing',
      intro: 'What is overdue, sorted by how long.',
    },
    {
      page: 'ask',
      name: 'record-a-dealer-payment',
      title: 'Record a dealer payment',
      intro: 'For money that came in outside the usual way.',
      submit: 'Record it',
      done: 'The payment is booked against the invoice.',
      steps: [
        {
          name: 'Payment',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountEuro',
                label: 'Amount in euro',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'received',
                label: 'Received on',
                type: 'date',
                required: true,
              },
              {
                name: 'came',
                label: 'How it came',
                type: 'choice',
                options: toOptions([
                  'Bank transfer',
                  'Cheque',
                  'Cash',
                  'Offset',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
