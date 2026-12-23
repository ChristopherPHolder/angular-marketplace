// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const quotingArea: AreaRegistration = {
  path: 'quoting',
  isForStaff: false,
  domains: [
    'home',
    'configurator',
    'templates',
    'negotiations',
    'deal-desk',
    'bundles',
    'opportunities',
    'territories',
    'quotas',
    'incentives',
    'renewals',
    'order-conversion',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
