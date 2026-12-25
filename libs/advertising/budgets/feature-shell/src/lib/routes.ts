import { pagesOf } from '@marketplace/core/kinds/feature';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** What ads may cost. */
export const routes = pagesOf(
  {
    domain: 'advertising/budgets',
    access: 'permission',
    store: BudgetsStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'budgets',
      title: 'Budgets',
      intro: 'How much is left, and how long it lasts.',
    },
  ],
);
