import { ReportDescription } from '@marketplace/core/reporting/util';

export const REVENUE: ReportDescription = {
  page: 'insights/revenue/revenue',
  title: 'Revenue',
  intro: 'What you earned, after what went back.',
  metrics: ['revenue', 'orders', 'refunds'],
  drawnAs: 'area',
  splits: [
    { name: 'country', label: 'Country', heading: 'By country' },
    { name: 'source', label: 'Source', heading: 'By source' },
  ],
};

export const REVENUE_BY_LISTING: ReportDescription = {
  page: 'insights/revenue/revenue-by-listing',
  title: 'Revenue by listing',
  intro: 'Which listings carry your shop.',
  metrics: ['revenue', 'orders', 'refunds'],
  drawnAs: 'bars',
  splits: [
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
  ],
};
