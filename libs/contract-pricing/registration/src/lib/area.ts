// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const contractPricingArea: AreaRegistration = {
  path: 'contract-pricing',
  isForStaff: false,
  domains: [
    'home',
    'tiers',
    'customer-prices',
    'catalogs',
    'discount-agreements',
    'rebates',
    'price-floors',
    'price-changes',
    'currencies',
    'cost-inputs',
    'competitor-watch',
    'promotion-budgets',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'contract-pricing',
    {
      home: ['lists-going-live', 'margin-warnings', 'price-list-reach'],
      tiers: ['next-tier', 'tier-revenue', 'unused-tiers'],
      'customer-prices': ['prices-expiring', 'below-floor', 'recent-overrides'],
      catalogs: ['catalog-preview', 'accounts-without-catalog', 'new-items'],
      'discount-agreements': [
        'agreements-ending',
        'discount-earned',
        'pending-amendments',
      ],
      rebates: ['rebate-progress', 'accrued-total', 'due-settlements'],
      'price-floors': [
        'blocked-quotes',
        'exceptions-waiting',
        'floor-coverage',
      ],
      'price-changes': [
        'changes-this-week',
        'affected-accounts',
        'rollback-ready',
      ],
      currencies: ['rate-movement', 'unpriced-currencies', 'next-refresh'],
      'cost-inputs': ['margin-at-risk', 'stale-costs', 'largest-increases'],
      'competitor-watch': [
        'cheaper-elsewhere',
        'position-shift',
        'watch-coverage',
      ],
      'promotion-budgets': [
        'budget-remaining',
        'overspend-risk',
        'campaign-split',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
