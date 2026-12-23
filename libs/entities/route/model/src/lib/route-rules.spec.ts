import type { Route } from './route';
import {
  canRouteBecome,
  isRouteOpen,
  nextRouteStatuses,
  routeProblem,
  routeProgress,
} from './route-rules';

const route: Route = {
  id: 'demo:1',
  status: 'planned',
  name: 'Morning round north',
  startsAt: '2026-03-09T12:00:00Z',
  distance: 4,
  stops: [{ address: '12 Harbour Street', task: 'deliver', done: false }],
};
const create = (changes: Partial<Route> = {}): Route => ({
  ...route,
  ...changes,
});

describe('the rules of a round', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextRouteStatuses(one)).toEqual(['driving', 'cancelled']);
    expect(canRouteBecome(one, 'driving')).toBe(true);
    expect(canRouteBecome(one, 'finished')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRouteOpen(create({ status: 'planned' }))).toBe(true);
    expect(isRouteOpen(create({ status: 'finished' }))).toBe(false);
  });

  const stop = {
    address: '4 Mill Lane',
    task: 'deliver' as const,
    done: false,
  };

  it('counts the stops done', () => {
    expect(
      routeProgress(create({ stops: [{ ...stop, done: true }, stop] })),
    ).toBe(50);
    expect(routeProgress(create({ stops: [] }))).toBe(0);
  });

  it('needs a driver, and every stop before it is finished', () => {
    expect(routeProblem(create({ status: 'driving', userId: undefined }))).toBe(
      'Say who drives which vehicle first',
    );
    expect(
      routeProblem(
        create({
          status: 'finished',
          vehicleId: 'demo:1',
          userId: 'demo:3',
          stops: [stop],
        }),
      ),
    ).toBe('There are stops left');
  });
});
