// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const sourcingArea: AreaRegistration = {
  path: 'sourcing',
  isForStaff: false,
  domains: [
    'home',
    'requests-for-information',
    'requests-for-proposal',
    'reverse-auctions',
    'supplier-discovery',
    'qualification',
    'scorecards',
    'awards',
    'category-plans',
    'supplier-portal',
    'supplier-changes',
    'spend-analysis',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
