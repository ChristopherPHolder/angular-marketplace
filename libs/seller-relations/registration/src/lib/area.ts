// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const sellerRelationsArea: AreaRegistration = {
  path: 'seller-relations',
  isForStaff: true,
  domains: [
    'home',
    'recruitment',
    'onboarding-program',
    'applications-review',
    'account-reviews',
    'assortment-gaps',
    'announcements-desk',
    'seller-tiers',
    'interventions',
    'seller-surveys',
    'managed-services',
    'expansion',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
