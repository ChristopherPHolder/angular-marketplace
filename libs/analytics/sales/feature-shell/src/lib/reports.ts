import { ReportDescription } from '@marketplace/core/reporting/util';

export const MARKET_SALES: ReportDescription = {
  page: 'analytics/sales/market-sales',
  title: 'Market sales',
  intro: 'What was sold, and what you earned from it.',
  metrics: ['revenue', 'orders', 'average-order', 'refunds'],
  drawnAs: 'area',
  splits: [
    {
      name: 'category',
      label: 'Category',
      heading: 'By category',
      link: 'discovery/categories/category',
    },
    {
      name: 'seller',
      label: 'Seller',
      heading: 'By seller',
      link: 'operations/seller-admin/seller-review',
      permission: 'operations.seller-admin.view',
    },
    { name: 'channel', label: 'Channel', heading: 'By channel' },
    { name: 'country', label: 'Country', heading: 'By country' },
  ],
};
