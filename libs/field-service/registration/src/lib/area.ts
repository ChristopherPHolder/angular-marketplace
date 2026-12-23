// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const fieldServiceArea: AreaRegistration = {
  path: 'field-service',
  isForStaff: false,
  domains: [
    'home',
    'dispatch',
    'technicians',
    'service-catalog',
    'site-surveys',
    'installation-jobs',
    'parts-on-van',
    'service-contracts',
    'quotes-on-site',
    'visit-payments',
    'customer-ratings',
    'remote-help',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
