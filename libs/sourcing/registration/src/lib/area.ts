// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sourcingArea: AreaRegistration = {
  path: 'sourcing',
  isForStaff: false,
  domains: [
    'home',
    'requests-for-information',
    'requests-for-proposal',
    'reverse-auctions',
    'supplier-discovery',
    'qualification',
    'scorecards',
    'awards',
    'category-plans',
    'supplier-portal',
    'supplier-changes',
    'spend-analysis',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'sourcing',
    {
      home: ['events-closing-soon', 'unanswered-suppliers', 'my-events'],
      'requests-for-information': [
        'answers-pending',
        'top-respondents',
        'closing-date',
      ],
      'requests-for-proposal': [
        'weighted-ranking',
        'evaluator-progress',
        'clarification-queue',
      ],
      'reverse-auctions': [
        'live-lowest-bid',
        'auction-clock',
        'participants-online',
      ],
      'supplier-discovery': [
        'new-candidates',
        'shortlist-size',
        'regional-spread',
      ],
      qualification: [
        'expiring-certificates',
        'files-to-review',
        'approved-share',
      ],
      scorecards: ['lowest-scores', 'score-movement', 'reviews-due'],
      awards: ['awaiting-sign-off', 'awarded-value', 'unsuccessful-bidders'],
      'category-plans': [
        'plans-due',
        'category-spend',
        'supplier-concentration',
      ],
      'supplier-portal': [
        'unconfirmed-orders',
        'payment-status',
        'document-requests',
      ],
      'supplier-changes': [
        'risky-changes',
        'pending-verification',
        'turnaround-time',
      ],
      'spend-analysis': ['maverick-spend', 'top-suppliers', 'classified-share'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
