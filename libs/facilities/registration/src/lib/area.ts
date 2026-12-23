// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const facilitiesArea: AreaRegistration = {
  path: 'facilities',
  isForStaff: true,
  domains: [
    'home',
    'equipment',
    'preventive',
    'contractors',
    'spaces',
    'energy',
    'safety-walks',
    'keys-and-badges',
    'visitors-log',
    'cleaning',
    'spare-supplies',
    'building-incidents',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
