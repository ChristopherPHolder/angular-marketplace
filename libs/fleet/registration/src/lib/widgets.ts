// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/drivers-on-the-road': preset('records/explorer/record-list', {
    kind: 'route',
    title: 'Drivers on the road',
    empty: 'Nobody is on the road',
    as: 'rows',
    filters: [],
    whenEmpty: 'say',
  }),
  'routes/late-stops': () =>
    import('@marketplace/fleet/routes/widget-late-stops').then(
      (m) => m.LateStopsWidget,
    ),
  'my-tour/next-stop': () =>
    import('@marketplace/fleet/my-tour/widget-next-stop').then(
      (m) => m.NextStopWidget,
    ),
  'vehicles/vehicles-off-the-road': () =>
    import('@marketplace/fleet/vehicles/widget-vehicles-off-the-road').then(
      (m) => m.VehiclesOffTheRoadWidget,
    ),
  'maintenance/next-inspections': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Next inspections',
    empty: 'Nothing is due',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'kind', value: 'maintenance' }],
    whenEmpty: 'say',
  }),
  'time-windows/bookable-times': () =>
    import('@marketplace/fleet/time-windows/widget-bookable-times').then(
      (m) => m.BookableTimesWidget,
    ),
  'failed-deliveries/failed-today': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Failed deliveries',
    empty: 'Every parcel found somebody',
    as: 'rows',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'returned' }],
    whenEmpty: 'say',
  }),
  'costs/delivery-cost-trend': () =>
    import('@marketplace/fleet/costs/widget-delivery-cost-trend').then(
      (m) => m.DeliveryCostTrendWidget,
    ),
};
