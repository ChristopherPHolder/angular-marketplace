// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const storesArea: AreaRegistration = {
  path: 'stores',
  isForStaff: true,
  domains: [
    'today',
    'directory',
    'counter',
    'tills',
    'pickup-desk',
    'counter-returns',
    'store-stock',
    'appointments',
    'price-tags',
    'comparison',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'stores',
    {
      today: ['store-sales'],
      directory: ['store-status'],
      counter: ['last-receipts'],
      tills: ['cash-difference'],
      'pickup-desk': ['waiting-pickups'],
      'store-stock': ['stock-in-stores'],
      appointments: ['next-appointments'],
      comparison: ['best-stores'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
