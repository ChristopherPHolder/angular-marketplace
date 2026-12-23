// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const earningsArea: AreaRegistration = {
  path: 'earnings',
  isForStaff: false,
  domains: [
    'balance',
    'payouts',
    'fees',
    'statements',
    'tax-reports',
    'seller-credit',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'earnings',
    {
      balance: ['balance-card'],
      payouts: ['next-payout'],
      fees: ['fee-estimate'],
      'seller-credit': ['credit-offer'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
