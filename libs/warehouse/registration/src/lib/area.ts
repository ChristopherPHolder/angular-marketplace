// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const warehouseArea: AreaRegistration = {
  path: 'warehouse',
  isForStaff: true,
  domains: [
    'today',
    'receiving',
    'places',
    'stock',
    'movements',
    'picking',
    'packing',
    'dispatch',
    'stocktaking',
    'returned-goods',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'warehouse',
    {
      today: ['warehouse-load'],
      receiving: ['arrivals-today'],
      places: ['free-space'],
      stock: ['running-low'],
      picking: ['waiting-picks'],
      packing: ['packed-today'],
      dispatch: ['next-pickups'],
      stocktaking: ['last-count'],
      'returned-goods': ['returns-to-check'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
