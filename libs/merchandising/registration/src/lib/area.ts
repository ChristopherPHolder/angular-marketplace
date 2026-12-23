// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const merchandisingArea: AreaRegistration = {
  path: 'merchandising',
  isForStaff: true,
  domains: [
    'home',
    'category-curation',
    'ranking-rules',
    'synonyms',
    'collections-planning',
    'assortment',
    'visual',
    'slots',
    'cross-sell',
    'labels-badges',
    'brand-stores',
    'launch-control',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
