import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReportsStore } from '@marketplace/advertising/reports/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Whether ads were worth it. */
export const routes = pagesOf(
  {
    domain: 'advertising/reports',
    access: 'permission',
    store: ReportsStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'ad-report',
      title: 'Ad report',
      intro: 'What you spent, and what came back.',
    },
  ],
);
