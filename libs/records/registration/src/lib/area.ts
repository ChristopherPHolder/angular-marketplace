// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const recordsArea: AreaRegistration = {
  path: 'records',
  isForStaff: true,
  domains: [
    'people',
    'catalog',
    'sales',
    'money',
    'stock',
    'logistics',
    'auctions',
    'outreach',
    'work',
    'governance',
    'technology',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
