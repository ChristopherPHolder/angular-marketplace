// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const planningArea: AreaRegistration = {
  path: 'planning',
  isForStaff: true,
  domains: [
    'home',
    'demand',
    'supply',
    'inventory-targets',
    'open-to-buy',
    'markdowns',
    'new-products',
    'capacity',
    'scenarios',
    'supplier-collaboration',
    'lead-times',
    'allocation-planning',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
