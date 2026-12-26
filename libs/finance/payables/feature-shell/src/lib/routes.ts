import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PayablesStore } from '@marketplace/finance/payables/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What the company owes. */
export const routes = pagesOf(
  {
    domain: 'finance/payables',
    access: 'permission',
    store: PayablesStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'bills-to-pay',
      title: 'Bills to pay',
      intro: 'Every bill that still waits, with its due date.',
      always: { status: 'open' },
    },
    {
      page: 'ask',
      name: 'pay-bills',
      title: 'Pay bills',
      intro: 'Pick what to pay, from which account, and on which day.',
      submit: 'Pay them',
      done: 'The payments are ready for the bank.',
      steps: [
        {
          name: 'Choose',
          schema: {
            fields: [
              {
                name: 'dueUntil',
                label: 'Due until',
                type: 'date',
                required: true,
              },
              {
                name: 'onlyDiscount',
                label: 'Only with discount',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Pay',
          schema: {
            fields: [
              {
                name: 'fromAccount',
                label: 'From account',
                type: 'choice',
                required: true,
                options: toOptions(['Main account', 'Savings', 'Tax account']),
              },
              {
                name: 'dayPayment',
                label: 'Day of payment',
                type: 'date',
                required: true,
              },
              { name: 'noteBank', label: 'Note for the bank', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
