import { toOptions } from '@marketplace/core/forms/util';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PremiumsStore } from '@marketplace/insurance/premiums/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** What holders owe and have paid. */
export const routes = pagesOf(
  {
    domain: 'insurance/premiums',
    access: 'permission',
    store: PremiumsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'premium-invoices',
      title: 'Premium invoices',
      intro: 'Charges for covers, due and settled.',
    },
    {
      page: 'detail',
      name: 'premium-invoice',
      title: 'Premium invoice',
    },
    {
      page: 'ask',
      name: 'charge-a-premium',
      title: 'Charge a premium',
      intro: 'Collect what a change or a late start left open.',
      submit: 'Charge it',
      done: 'The charge is made.',
      steps: [
        {
          name: 'Charge',
          schema: {
            fields: [
              {
                name: 'coverNumber',
                label: 'Cover number',
                type: 'text',
                required: true,
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Due',
          schema: {
            fields: [
              { name: 'due', label: 'Due on', type: 'date', required: true },
              {
                name: 'method',
                label: 'Method',
                type: 'choice',
                required: true,
                options: toOptions(['Card', 'Direct debit', 'Bank transfer']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'premium-collection',
      title: 'Premium collection',
      intro: 'Money collected, late and lost.',
      views: COVER_VIEWS,
      all: 'covers',
    },
    {
      page: 'ask',
      name: 'arrange-instalments',
      title: 'Arrange instalments',
      intro: 'Split a yearly premium into smaller parts.',
      submit: 'Arrange them',
      done: 'The plan is set up and confirmed by mail.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'coverNumber',
                label: 'Cover number',
                type: 'text',
                required: true,
              },
              {
                name: 'instalments',
                label: 'Instalments',
                type: 'number',
                required: true,
                min: 2,
                max: 12,
              },
              {
                name: 'firstPayment',
                label: 'First payment',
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
