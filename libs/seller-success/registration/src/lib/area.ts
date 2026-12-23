// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sellerSuccessArea: AreaRegistration = {
  path: 'seller-success',
  isForStaff: false,
  domains: [
    'home',
    'account-health',
    'service-levels',
    'policy-center',
    'verification',
    'permits',
    'listing-quality',
    'growth-advisor',
    'academy',
    'holidays',
    'seller-support',
    'fee-estimator',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'seller-success',
    {
      home: ['health-score', 'next-best-action', 'policy-news'],
      'account-health': ['standing', 'metric-at-risk', 'appeal-status'],
      'service-levels': ['ship-on-time', 'response-time', 'cancellation-rate'],
      'policy-center': [
        'unread-policies',
        'upcoming-changes',
        'my-acknowledgements',
      ],
      verification: ['what-is-missing', 'review-time', 'payout-hold'],
      permits: ['open-categories', 'permits-expiring', 'application-state'],
      'listing-quality': ['worst-listings', 'score-trend', 'quick-fixes'],
      'growth-advisor': ['missed-sales', 'demand-near-you', 'price-advice'],
      academy: ['recommended-lesson', 'certificate-progress', 'next-webinar'],
      holidays: ['shop-closed-soon', 'peak-dates', 'affected-orders'],
      'seller-support': ['open-cases', 'suggested-answers', 'callback-slot'],
      'fee-estimator': ['fee-preview', 'take-rate', 'upcoming-fee-changes'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
