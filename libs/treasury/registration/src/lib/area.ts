// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
