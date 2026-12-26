import type { Route } from './route';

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
