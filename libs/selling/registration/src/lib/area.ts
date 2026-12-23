// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const sellingArea: AreaRegistration = {
  path: 'selling',
  isForStaff: false,
  domains: [
    'overview',
    'onboarding',
    'editor',
    'inventory',
    'sales',
    'repricing',
    'promotions',
    'shopfront',
    'reputation',
    'shipping',
    'returns-received',
    'offers-received',
    'team',
    'plans',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'selling',
    {
      overview: ['sales-today', 'to-do-list'],
      onboarding: ['setup-checklist'],
      editor: ['listing-quality', 'photo-tips'],
      inventory: ['stock-alerts', 'expiring-listings'],
      sales: ['open-sales', 'sales-chart'],
      repricing: ['price-suggestion'],
      promotions: ['promotion-status'],
      shopfront: ['shopfront-status'],
      reputation: ['reputation-score'],
      shipping: ['labels-to-print'],
      'returns-received': ['open-returns'],
      'offers-received': ['new-offers'],
      plans: ['plan-usage'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'repricing.start',
      module: 'selling/repricing',
      permission: 'selling.repricing.manage',
      load: () =>
        import('@marketplace/selling/repricing/data-access').then(
          (m) => m.repricingStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
