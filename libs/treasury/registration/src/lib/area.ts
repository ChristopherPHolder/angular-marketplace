// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const treasuryArea: AreaRegistration = {
  path: 'treasury',
  isForStaff: true,
  domains: [
    'home',
    'cash-forecast',
    'payment-approvals',
    'credit-risk',
    'collections-agency',
    'chargebacks',
    'payment-providers',
    'loans',
    'guarantees',
    'currency-conversion',
    'fraud-payments',
    'period-close',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'treasury',
    {
      home: ['cash-today', 'low-balances', 'pending-moves'],
      'cash-forecast': ['next-shortfall', 'inflows', 'outflows'],
      'payment-approvals': [
        'awaiting-two-signatures',
        'cut-off-time',
        'batch-total',
      ],
      'credit-risk': ['watch-list', 'overdue-exposure', 'reviews-due'],
      'collections-agency': ['promises-due', 'recovered', 'write-offs'],
      chargebacks: ['respond-by', 'at-risk-amount', 'ratio-alert'],
      'payment-providers': ['cheapest-route', 'decline-rate', 'outages'],
      loans: ['headroom', 'next-interest', 'covenants'],
      guarantees: ['expiring', 'committed-amount', 'claims'],
      'currency-conversion': ['best-rate-today', 'spread-paid', 'scheduled'],
      'fraud-payments': ['held-payments', 'false-declines', 'loss-rate'],
      'period-close': ['days-to-close', 'blockers', 'my-tasks'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
