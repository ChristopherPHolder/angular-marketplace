// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sellingArea: AreaRegistration = {
  path: 'selling',
  isForStaff: false,
  domains: [
    'onboarding',
    'editor',
    'inventory',
    'promotions',
    'shopfront',
    'reputation',
    'team',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'selling',
    {
      onboarding: ['setup-checklist'],
      editor: ['listing-quality', 'photo-tips'],
      inventory: ['stock-alerts', 'expiring-listings'],
      promotions: ['promotion-status'],
      shopfront: ['shopfront-status'],
      reputation: ['reputation-score'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
