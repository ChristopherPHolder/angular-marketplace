import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Getting paid for visits. */
export const routes = pagesOf(
  {
    domain: 'field-service/visit-payments',
    access: 'signed-in',
    store: VisitPaymentsStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'visit-invoices',
      title: 'Visit invoices',
      intro: 'Invoices for visits.',
    },
    {
      page: 'detail',
      name: 'visit-invoice',
      title: 'Visit invoice',
    },
    {
      page: 'ask',
      name: 'take-payment-on-site',
      title: 'Take payment on site',
      intro: 'Settle the bill before you leave.',
      submit: 'Take the payment',
      done: 'The payment is recorded.',
      steps: [
        {
          name: 'Payment',
          schema: {
            fields: [
              {
                name: 'invoiceSettle',
                label: 'Invoice to settle',
                type: 'text',
                required: true,
              },
              {
                name: 'amountReceived',
                label: 'Amount received',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'methodUsed',
                label: 'Method used',
                type: 'choice',
                required: true,
                options: toOptions(['Card', 'Cash', 'Bank transfer']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'collection-rate',
      title: 'Collection rate',
      intro: 'How much is paid on the day.',
      notes: [
        {
          heading: 'Say the price early',
          text: 'Surprises are what go unpaid.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'apply-a-call-out-fee',
      title: 'Apply a call-out fee',
      intro: 'Charge for a trip that found nothing to fix or nobody home.',
      submit: 'Apply it',
      done: 'The fee is added.',
      steps: [
        {
          name: 'Fee',
          schema: {
            fields: [
              {
                name: 'visitNumber',
                label: 'Visit number',
                type: 'text',
                required: true,
              },
              {
                name: 'feeAmount',
                label: 'Fee amount',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
              {
                name: 'whyApplies',
                label: 'Why it applies',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Nobody home',
                  'No fault found',
                  'Outside hours',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
