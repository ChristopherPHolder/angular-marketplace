// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
