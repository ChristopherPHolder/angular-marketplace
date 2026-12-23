// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const shippingDeskArea: AreaRegistration = {
  path: 'shipping-desk',
  isForStaff: true,
  domains: [
    'home',
    'carriers',
    'rate-cards',
    'checkout-options',
    'zones',
    'packaging',
    'tracking',
    'carrier-claims',
    'freight',
    'freight-audit',
    'pickups',
    'customs-papers',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
