// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const insuranceArea: AreaRegistration = {
  path: 'insurance',
  isForStaff: true,
  domains: [
    'home',
    'products',
    'quotes',
    'underwriting',
    'claims-handling',
    'assessors',
    'premiums',
    'renewals-desk',
    'insurer-partners',
    'fraud-screening',
    'certificates-of-cover',
    'reserves',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'insurance',
    {
      home: ['covers-active', 'premium-today', 'claims-open'],
      products: ['best-seller', 'loss-ratio', 'attach-rate'],
      quotes: ['quotes-open', 'conversion-today', 'referrals'],
      underwriting: ['waiting-risks', 'decision-time', 'declined-share'],
      'claims-handling': ['new-losses', 'reserve-total', 'oldest-claim'],
      assessors: ['assessments-due', 'available-assessors', 'average-estimate'],
      premiums: ['overdue-premiums', 'collected-share', 'refunds-due'],
      'renewals-desk': ['due-this-week', 'retention', 'price-complaints'],
      'insurer-partners': [
        'capacity-left',
        'commission-due',
        'contract-renewals',
      ],
      'fraud-screening': ['alerts-today', 'saved-amount', 'linked-claims'],
      'certificates-of-cover': [
        'unsent-certificates',
        'downloads',
        'verification-checks',
      ],
      reserves: ['reserve-change', 'shortfall-risk', 'large-losses'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
