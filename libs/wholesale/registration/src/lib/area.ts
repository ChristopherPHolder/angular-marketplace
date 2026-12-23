// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const wholesaleArea: AreaRegistration = {
  path: 'wholesale',
  isForStaff: false,
  domains: [
    'home',
    'dealers',
    'applications',
    'line-sheets',
    'order-grids',
    'allocations',
    'pre-season',
    'stock-orders',
    'consigned-stock',
    'territory-rules',
    'marketing-support',
    'dealer-finance',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
