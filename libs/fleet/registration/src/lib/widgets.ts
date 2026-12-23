// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/drivers-on-the-road': () =>
    import('@marketplace/fleet/today/widget-drivers-on-the-road').then(
      (m) => m.DriversOnTheRoadWidget,
    ),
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
  'maintenance/next-inspections': () =>
    import('@marketplace/fleet/maintenance/widget-next-inspections').then(
      (m) => m.NextInspectionsWidget,
    ),
  'time-windows/bookable-times': () =>
    import('@marketplace/fleet/time-windows/widget-bookable-times').then(
      (m) => m.BookableTimesWidget,
    ),
  'failed-deliveries/failed-today': () =>
    import('@marketplace/fleet/failed-deliveries/widget-failed-today').then(
      (m) => m.FailedTodayWidget,
    ),
  'costs/delivery-cost-trend': () =>
    import('@marketplace/fleet/costs/widget-delivery-cost-trend').then(
      (m) => m.DeliveryCostTrendWidget,
    ),
};
