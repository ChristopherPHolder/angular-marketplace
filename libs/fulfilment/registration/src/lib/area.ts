// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const fulfilmentArea: AreaRegistration = {
  path: 'fulfilment',
  isForStaff: true,
  domains: [
    'home',
    'sourcing-rules',
    'nodes',
    'availability-promise',
    'splits',
    'backorders',
    'preorders',
    'store-fulfilment',
    'dropship',
    'exceptions',
    'pickup-network',
    'peak-readiness',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
