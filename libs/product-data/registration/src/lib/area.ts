// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const productDataArea: AreaRegistration = {
  path: 'product-data',
  isForStaff: true,
  domains: [
    'today',
    'items',
    'missing-details',
    'translations',
    'pictures',
    'item-groups',
    'related-items',
    'approvals',
    'duplicates',
    'outlets',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'product-data',
    {
      today: ['completeness-of-products'],
      items: ['recently-changed-items'],
      'missing-details': ['missing-details'],
      translations: ['translation-progress'],
      pictures: ['items-without-pictures'],
      approvals: ['items-to-approve'],
      outlets: ['outlet-errors'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
