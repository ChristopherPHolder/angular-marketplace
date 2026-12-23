// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const venuesArea: AreaRegistration = {
  path: 'venues',
  isForStaff: true,
  forVisitors: ['resale'],
  domains: [
    'home',
    'events',
    'halls',
    'price-plans',
    'holds',
    'guest-lists',
    'box-office',
    'entry',
    'programs',
    'speakers',
    'crew',
    'exhibitors',
    'seasons',
    'resale',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'venues',
    {
      home: ['tickets-sold'],
      'price-plans': ['places-left'],
      entry: ['people-inside'],
      programs: ['program-today'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
