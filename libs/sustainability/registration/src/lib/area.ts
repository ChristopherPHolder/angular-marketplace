// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const sustainabilityArea: AreaRegistration = {
  path: 'sustainability',
  isForStaff: true,
  domains: [
    'home',
    'emissions',
    'product-footprint',
    'green-claims',
    'packaging-footprint',
    'circular',
    'supplier-footprint',
    'offsets',
    'low-impact-delivery',
    'repairability',
    'waste',
    'disclosures',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
