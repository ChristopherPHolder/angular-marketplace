// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const advertisingArea: AreaRegistration = {
  path: 'advertising',
  isForStaff: false,
  domains: ['campaigns', 'boosts', 'creatives', 'budgets', 'reports'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'advertising',
    {
      campaigns: ['campaign-status'],
      boosts: ['sponsored-listings', 'sponsored-sellers'],
      creatives: ['ad-preview'],
      budgets: ['budget-left'],
      reports: ['ad-performance'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'boost.start',
      module: 'advertising/boosts',
      permission: 'advertising.boosts.manage',
      load: () =>
        import('@marketplace/advertising/boosts/data-access').then(
          (m) => m.boostStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
