import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** A second look before money leaves. */
export const routes = pagesOf(
  {
    domain: 'treasury/payment-approvals',
    access: 'permission',
    store: PaymentApprovalsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payments-to-release',
      title: 'Payments to release',
      intro: 'Payments waiting for approval.',
    },
    {
      page: 'detail',
      name: 'payment-release',
      title: 'Payment release',
    },
    {
      page: 'ask',
      name: 'create-a-payment-batch',
      title: 'Create a payment batch',
      intro: 'Gather due payments and send them for release.',
      submit: 'Create the batch',
      done: 'The batch is waiting for approval.',
      steps: [
        {
          name: 'Batch',
          schema: {
            fields: [
              {
                name: 'batchTitle',
                label: 'Batch title',
                type: 'text',
                required: true,
              },
              {
                name: 'payItemsDue',
                label: 'Pay items due by',
                type: 'date',
                required: true,
              },
              {
                name: 'highestSingleAmount',
                label: 'Highest single amount',
                type: 'number',
                min: 1,
                max: 10000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'release-overview',
      title: 'Release overview',
      intro: 'What is waiting, and for whom.',
      notes: [
        {
          heading: 'Four eyes',
          text: 'The one who enters a payment never releases it.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reject-a-payment',
      title: 'Reject a payment',
      intro: 'Hold back a payment that looks wrong.',
      submit: 'Reject',
      done: 'The payment is stopped.',
      steps: [
        {
          name: 'Rejection',
          schema: {
            fields: [
              {
                name: 'paymentReference',
                label: 'Payment reference',
                type: 'text',
                required: true,
              },
              {
                name: 'whyStop',
                label: 'Why stop it?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Wrong amount',
                  'Wrong account',
                  'Not due',
                  'Suspicious',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
