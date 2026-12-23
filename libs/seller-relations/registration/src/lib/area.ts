// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sellerRelationsArea: AreaRegistration = {
  path: 'seller-relations',
  isForStaff: true,
  domains: [
    'home',
    'recruitment',
    'onboarding-program',
    'applications-review',
    'account-reviews',
    'assortment-gaps',
    'announcements-desk',
    'seller-tiers',
    'interventions',
    'seller-surveys',
    'managed-services',
    'expansion',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'seller-relations',
    {
      home: ['my-sellers', 'at-risk-sellers', 'new-this-month'],
      recruitment: ['response-rate', 'hot-prospects', 'category-gaps'],
      'onboarding-program': [
        'stuck-sellers',
        'days-to-first-sale',
        'steps-failing',
      ],
      'applications-review': [
        'awaiting-review',
        'approval-rate',
        'missing-answers',
      ],
      'account-reviews': ['reviews-due', 'open-actions', 'growth-versus-plan'],
      'assortment-gaps': ['unmet-searches', 'biggest-gap', 'gaps-closed'],
      'announcements-desk': [
        'unread-bulletins',
        'next-send',
        'feedback-received',
      ],
      'seller-tiers': ['promoted-sellers', 'about-to-drop', 'benefit-cost'],
      interventions: ['follow-ups-due', 'improved-sellers', 'repeat-warnings'],
      'seller-surveys': ['sentiment-score', 'top-requests', 'ideas-planned'],
      'managed-services': [
        'popular-services',
        'provider-ratings',
        'requests-waiting',
      ],
      expansion: ['ready-sellers', 'blocked-expansions', 'new-revenue'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
