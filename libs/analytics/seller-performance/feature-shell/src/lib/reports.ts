import { ReportDescription } from '@marketplace/core/reporting/util';

export const SELLER_PERFORMANCE: ReportDescription = {
  page: 'analytics/seller-performance/seller-performance',
  title: 'Seller performance',
  intro: 'Who sells, who answers, and who needs help.',
  metrics: ['revenue', 'answer-time', 'active-sellers'],
  splits: [
    {
      name: 'seller',
      label: 'Seller',
      heading: 'By seller',
      link: 'operations/seller-admin/seller-review',
      permission: 'operations.seller-admin.view',
    },
  ],
};
