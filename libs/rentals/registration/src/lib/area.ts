// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const rentalsArea: AreaRegistration = {
  path: 'rentals',
  isForStaff: false,
  domains: [
    'home',
    'fleet-of-assets',
    'rate-plans',
    'availability-calendar',
    'handovers',
    'damage',
    'deposits',
    'late-returns',
    'renter-checks',
    'delivery-runs',
    'long-term',
    'asset-returns',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
