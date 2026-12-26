import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What we bill sellers each cycle. */
export const routes = pagesOf(
  {
    domain: 'commissions/seller-invoices',
    access: 'permission',
    store: SellerInvoicesStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-invoices',
      title: 'Seller invoices',
      intro: 'Invoices to sellers and their state.',
    },
    {
      page: 'detail',
      name: 'seller-invoice',
      title: 'Seller invoice',
    },
    {
      page: 'ask',
      name: 'issue-a-manual-invoice',
      title: 'Issue a manual invoice',
      intro: 'For charges the monthly run doesn’t know about.',
      submit: 'Issue it',
      done: 'The invoice is issued and sent to the seller.',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              { name: 'due', label: 'Due on', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Lines',
          schema: {
            fields: [
              {
                name: 'charged',
                label: 'What is charged',
                type: 'long-text',
                required: true,
              },
              {
                name: 'netAmountEuro',
                label: 'Net amount in euro',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'invoicing-cycle',
      title: 'Invoicing cycle',
      intro: 'How far this month’s run is, and what failed.',
    },
    {
      page: 'ask',
      name: 'credit-a-seller',
      title: 'Credit a seller',
      intro: 'Correct an invoice the proper way, with a credit note.',
      submit: 'Write the credit note',
      done: 'The credit note is issued and offsets the next payment.',
      steps: [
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
                name: 'creditEuro',
                label: 'Credit in euro',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reasonNote',
                label: 'Reason on the note',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
