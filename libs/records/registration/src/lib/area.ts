// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const recordsArea: AreaRegistration = {
  path: 'records',
  isForStaff: true,
  domains: [
    'people',
    'catalog',
    'sales',
    'money',
    'stock',
    'logistics',
    'auctions',
    'outreach',
    'work',
    'governance',
    'technology',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'records',
    {
      explorer: [
        'record-list',
        'record-breakdown',
        'record-progress',
        'record-countdown',
        'record-spotlight',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
