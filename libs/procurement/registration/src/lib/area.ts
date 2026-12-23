// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const procurementArea: AreaRegistration = {
  path: 'procurement',
  isForStaff: false,
  domains: [
    'home',
    'guided-buying',
    'punchout',
    'hosted-catalogs',
    'purchase-lists',
    'blanket-orders',
    'goods-receipt',
    'invoice-matching',
    'purchase-cards',
    'delivery-points',
    'buyer-intake',
    'savings',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
