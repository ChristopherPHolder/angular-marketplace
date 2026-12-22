import { ReportDescription } from '@marketplace/core/reporting/util';

export const QUALITY_OF_SERVICE: ReportDescription = {
  page: 'analytics/service-quality/quality-of-service',
  title: 'Quality of service',
  intro: 'How fast we answer, and how often something goes wrong.',
  metrics: ['answer-time', 'cases', 'claims'],
  splits: [
    { name: 'topic', label: 'Topic', heading: 'By topic', metric: 'cases' },
    { name: 'reason', label: 'Reason', heading: 'By reason', metric: 'claims' },
    {
      name: 'seller',
      label: 'Seller',
      heading: 'By seller',
      link: 'operations/seller-admin/seller-review',
      permission: 'operations.seller-admin.view',
      metric: 'claims',
    },
  ],
};
