import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpendingStore } from '@marketplace/business/spending/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Where the money of a company goes. */
export const routes = pagesOf(
  {
    domain: 'business/spending',
    access: 'signed-in',
    store: SpendingStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'spending-report',
      title: 'Spending report',
      intro: 'What each team spent, and on what.',
      notes: [
        {
          heading: 'Reading it',
          text: 'A team near its limit shows up first in the team budgets.',
        },
      ],
    },
  ],
);
