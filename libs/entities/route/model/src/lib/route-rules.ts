import type { Route } from './route';
import type { RouteStatus } from './route-options';

/** What to call one, in a list or a page title. */
export function routeTitle(route: Route): string {
  return route.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RouteStatus, readonly RouteStatus[]>> = {
  planned: ['driving', 'cancelled'],
  driving: ['finished', 'cancelled'],
  finished: [],
  cancelled: [],
};

const OPEN: readonly RouteStatus[] = ['planned', 'driving'];

export function nextRouteStatuses({
  status,
}: Pick<Route, 'status'>): readonly RouteStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRouteBecome(
  { status }: Pick<Route, 'status'>,
  next: RouteStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRouteOpen({ status }: Pick<Route, 'status'>): boolean {
  return OPEN.includes(status);
}

/** From 0 to 100, by the stops done. */
export function routeProgress({ stops }: Pick<Route, 'stops'>): number {
  return stops.length
    ? Math.round((stops.filter(({ done }) => done).length / stops.length) * 100)
    : 0;
}

export function routeProblem({
  status,
  vehicleId,
  userId,
  stops,
}: Route): string | undefined {
  if (status !== 'driving' && status !== 'finished') return undefined;
  if (!vehicleId || !userId) return 'Say who drives which vehicle first';
  return status === 'finished' && stops.some(({ done }) => !done)
    ? 'There are stops left'
    : undefined;
}
