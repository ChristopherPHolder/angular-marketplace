// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const commissionsArea: AreaRegistration = {
  path: 'commissions',
  isForStaff: true,
  domains: [
    'home',
    'schedules',
    'seller-plans',
    'listing-fees',
    'incentive-offers',
    'seller-invoices',
    'payout-runs',
    'reserves-holds',
    'reconciliation',
    'tax-collection',
    'negotiated-terms',
    'revenue-planning',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'commissions',
    {
      home: ['earned-today', 'effective-rate', 'disputes-open'],
      schedules: ['unrated-categories', 'upcoming-change', 'average-rate'],
      'seller-plans': ['upgrades', 'downgrade-risk', 'plan-revenue'],
      'listing-fees': ['fees-today', 'free-allowance', 'unpaid-fees'],
      'incentive-offers': ['cost-this-month', 'expiring-waivers', 'activation'],
      'seller-invoices': ['cycle-status', 'unpaid-invoices', 'disputed-lines'],
      'payout-runs': ['next-payout', 'held-amount', 'failed-transfers'],
      'reserves-holds': ['negative-balances', 'release-queue', 'exposure'],
      reconciliation: ['difference-today', 'unmatched-lines', 'last-file'],
      'tax-collection': [
        'due-to-authorities',
        'missing-tax-ids',
        'next-filing',
      ],
      'negotiated-terms': [
        'terms-expiring',
        'rate-exceptions',
        'approval-queue',
      ],
      'revenue-planning': ['forecast-gap', 'best-scenario', 'driver-changes'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
