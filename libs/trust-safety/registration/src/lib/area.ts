// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const trustSafetyArea: AreaRegistration = {
  path: 'trust-safety',
  isForStaff: true,
  domains: [
    'home',
    'notices',
    'statements-of-reasons',
    'appeals',
    'trader-checks',
    'listing-screening',
    'counterfeits',
    'product-recalls',
    'account-risk',
    'review-integrity',
    'transparency',
    'policy-lab',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'trust-safety',
    {
      home: ['urgent-cases', 'queue-age', 'repeat-offenders'],
      notices: ['deadlines', 'trusted-flaggers', 'pending-replies'],
      'statements-of-reasons': [
        'unsent-statements',
        'automated-share',
        'appeal-rate',
      ],
      appeals: ['appeals-waiting', 'overturned-share', 'oldest-appeal'],
      'trader-checks': ['incomplete-traders', 'expiring-proof', 'checks-today'],
      'listing-screening': ['held-listings', 'false-alarms', 'new-terms'],
      counterfeits: ['fakes-removed', 'rights-to-verify', 'hot-brands'],
      'product-recalls': ['buyers-to-tell', 'listings-pulled', 'new-recalls'],
      'account-risk': ['risk-spikes', 'linked-accounts', 'blocked-logins'],
      'review-integrity': [
        'bursts-detected',
        'incentivised-share',
        'waiting-reviews',
      ],
      transparency: ['next-report', 'requests-open', 'median-action-time'],
      'policy-lab': [
        'rules-changing',
        'violations-by-rule',
        'comments-received',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
