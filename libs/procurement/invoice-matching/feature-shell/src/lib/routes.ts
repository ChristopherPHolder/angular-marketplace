import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { InvoiceMatchingStore } from '@marketplace/procurement/invoice-matching/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Checking invoices against orders and receipts. */
export const routes = pagesOf(
  {
    domain: 'procurement/invoice-matching',
    access: 'signed-in',
    store: InvoiceMatchingStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'invoices-to-match',
      title: 'Invoices to match',
      intro: 'Invoices waiting for a match, the oldest first.',
    },
    {
      page: 'detail',
      name: 'match-result',
      title: 'Match result',
    },
    {
      page: 'ask',
      name: 'resolve-a-mismatch',
      title: 'Resolve a mismatch',
      intro: 'Decide what happens with the difference.',
      submit: 'Resolve it',
      done: 'Saved. The invoice moves on.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'invoiceNumber',
                label: 'Invoice number',
                type: 'text',
                required: true,
              },
              {
                name: 'we',
                label: 'What do we do?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Accept the difference',
                  'Ask for a credit note',
                  'Hold payment',
                ]),
              },
              {
                name: 'reason',
                label: 'Reason',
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
      name: 'matching-rate',
      title: 'Matching rate',
      intro: 'How many invoices pass without anybody touching them.',
      notes: [
        {
          heading: 'Raise the rate',
          text: 'Most failures come from missing receipts, not wrong prices.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-tolerances',
      title: 'Set tolerances',
      intro: 'How far an invoice may differ and still pass.',
      submit: 'Save',
      done: 'Saved. New invoices are checked this way.',
      steps: [
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'priceDifferencePercent',
                label: 'Price difference in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 20,
              },
              {
                name: 'highestAmountThat',
                label: 'Highest amount that passes',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Quantity',
          schema: {
            fields: [
              {
                name: 'quantityDifferencePercent',
                label: 'Quantity difference in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 20,
              },
              {
                name: 'requireReceipt',
                label: 'Require a receipt',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
