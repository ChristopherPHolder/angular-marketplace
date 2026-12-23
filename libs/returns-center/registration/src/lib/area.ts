// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const returnsCenterArea: AreaRegistration = {
  path: 'returns-center',
  isForStaff: true,
  domains: [
    'home',
    'policies',
    'reasons',
    'labels',
    'receiving',
    'inspection',
    'refund-decisions',
    'exchanges',
    'disposition',
    'vendor-returns',
    'abuse-screening',
    'drop-off',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
