import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';

/** How somebody pays. */
export const routes = pagesOf(
  { domain: 'purchase/payments', access: 'signed-in', store: PaymentsStore },
  [
    {
      page: 'own-list',
      name: 'payment-methods',
      title: 'Payment methods',
      intro: 'The cards and accounts you can pay with.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'ends', label: 'Ends with', type: 'text' },
        { name: 'expires', label: 'Expires', type: 'text' },
        { name: 'usedFirst', label: 'Used first', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'add-a-payment-method',
      title: 'Add a payment method',
      intro: 'We never see the full number. Our payment partner keeps it.',
      submit: 'Save it',
      done: 'Saved. You can pay with it from now on.',
      steps: [
        {
          name: 'Method',
          schema: {
            fields: [
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions(['Card', 'Bank account', 'Wallet']),
              },
              {
                name: 'name',
                label: 'Name on it',
                type: 'text',
                required: true,
              },
              { name: 'call', label: 'What do you call it?', type: 'text' },
            ],
          },
        },
        {
          name: 'Use',
          schema: {
            fields: [
              { name: 'useFirst', label: 'Use it first', type: 'yes-no' },
              {
                name: 'alsoDeposits',
                label: 'Also for deposits',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
