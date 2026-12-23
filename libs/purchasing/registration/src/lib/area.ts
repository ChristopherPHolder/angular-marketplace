// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const purchasingArea: AreaRegistration = {
  path: 'purchasing',
  isForStaff: true,
  domains: [
    'today',
    'suppliers',
    'supplier-prices',
    'purchase-orders',
    'reordering',
    'approvals',
    'supplier-bills',
    'complaints',
    'agreements',
    'supplier-quality',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'purchasing',
    {
      today: ['open-purchase-orders'],
      suppliers: ['supplier-card'],
      'supplier-prices': ['price-changes'],
      'purchase-orders': ['late-deliveries'],
      reordering: ['reorder-suggestions'],
      approvals: ['purchases-to-approve'],
      'supplier-bills': ['bills-to-check'],
      agreements: ['agreements-that-end-soon'],
      'supplier-quality': ['supplier-score'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
