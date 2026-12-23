// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const businessArea: AreaRegistration = {
  path: 'business',
  isForStaff: false,
  domains: [
    'today',
    'requisitions',
    'approvals',
    'team-budgets',
    'order-lists',
    'quick-order',
    'agreed-prices',
    'cost-centers',
    'spending',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'business',
    {
      today: ['company-spending'],
      requisitions: ['my-purchase-requests'],
      approvals: ['requests-to-approve'],
      'team-budgets': ['budget-left'],
      'order-lists': ['reorder-in-one-step'],
      'quick-order': ['quick-order'],
      'agreed-prices': ['your-price'],
      spending: ['spending-by-team'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'requisition.start',
      module: 'business/requisitions',
      signedIn: true,
      load: () =>
        import('@marketplace/business/requisitions/data-access').then(
          (m) => m.requisitionStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
