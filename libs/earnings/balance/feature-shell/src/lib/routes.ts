import { pagesOf } from '@marketplace/core/kinds/feature';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** What a seller has in their account. */
export const routes = pagesOf(
  {
    domain: 'earnings/balance',
    access: 'permission',
    store: BalanceStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'balance',
      title: 'Balance',
      intro: 'What is yours, what is on hold, and what comes next.',
      notes: [
        {
          heading: 'Why some of it waits',
          text: 'We hold a payment until the buyer has had three days to look at what arrived.',
        },
      ],
    },
    {
      page: 'list',
      name: 'transactions',
      title: 'Transactions',
      intro: 'Every payment in and out.',
    },
  ],
);
