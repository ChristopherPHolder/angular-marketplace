// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const analyticsArea: AreaRegistration = {
  path: 'analytics',
  isForStaff: true,
  domains: [
    'health',
    'sales',
    'acquisition',
    'supply',
    'seller-performance',
    'widget-performance',
    'service-quality',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
