// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
