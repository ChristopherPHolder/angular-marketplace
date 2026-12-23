import type { Route, RouteStop } from './route';
import { ROUTE_STATUSES, ROUTE_STOP_TASK_OPTIONS } from './route-options';
import { flag, listOf, moment, number, object, oneOf, text } from './readers';

const readRouteStop = object<RouteStop>(
  {
    address: text,
    task: oneOf(ROUTE_STOP_TASK_OPTIONS),
    done: flag,
  },
  {},
);

const read = object<Route>(
  {
    id: text,
    status: oneOf(ROUTE_STATUSES),
    name: text,
    startsAt: moment,
    distance: number,
    stops: listOf(readRouteStop),
  },
  {
    vehicleId: text,
    vehicleName: text,
    userId: text,
    userName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRoute(value: unknown): Route | undefined {
  return read(value);
}
