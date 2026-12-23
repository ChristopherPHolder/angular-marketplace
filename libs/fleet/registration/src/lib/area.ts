// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const fleetArea: AreaRegistration = {
  path: 'fleet',
  isForStaff: true,
  domains: [
    'today',
    'routes',
    'my-tour',
    'drivers',
    'vehicles',
    'maintenance',
    'delivery-areas',
    'time-windows',
    'failed-deliveries',
    'costs',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'fleet',
    {
      today: ['drivers-on-the-road'],
      routes: ['late-stops'],
      'my-tour': ['next-stop'],
      vehicles: ['vehicles-off-the-road'],
      maintenance: ['next-inspections'],
      'time-windows': ['bookable-times'],
      'failed-deliveries': ['failed-today'],
      costs: ['delivery-cost-trend'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
