import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/business/today/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Buying for a company, at a glance. */
export const routes = pagesOf(
  {
    domain: 'business/today',
    access: 'signed-in',
    store: TodayStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'company-purchasing',
      title: 'Company purchasing',
      intro: 'What your company bought, and what waits for a yes.',
      notes: [
        {
          heading: 'Good to know',
          text: 'Orders above your limit go to somebody to approve first.',
        },
      ],
    },
  ],
);
