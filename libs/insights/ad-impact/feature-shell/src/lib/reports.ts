import { ReportDescription } from '@marketplace/core/reporting/util';

export const AD_IMPACT: ReportDescription = {
  page: 'insights/ad-impact/ad-impact',
  title: 'Ad impact',
  intro: 'What your ads brought, and what would have come anyway.',
  metrics: ['ad-orders', 'ad-spend', 'orders'],
  splits: [
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      metric: 'ad-orders',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
  ],
};
