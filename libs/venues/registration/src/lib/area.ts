// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const venuesArea: AreaRegistration = {
  path: 'venues',
  isForStaff: true,
  domains: ['events', 'halls', 'price-plans', 'holds', 'box-office'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf('venues', { 'price-plans': ['places-left'] }, () =>
    import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
