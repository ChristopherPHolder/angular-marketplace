import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBookingRepositoryFake } from '@marketplace/entities/booking/testing';
import {
  RouteRepositoryFake,
  provideRouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { DispatchStore } from './dispatch-store';

describe(DispatchStore, () => {
  it('lists again after something was removed', async () => {
    const { store, routeFake } = createStore();
    routeFake.setRoutes(routeMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(routeMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'driving', label: 'Start the round' });
    expect(store.steps(routeMother.build({ status: 'finished' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, routeFake } = createStore();
    const route = routeMother.build({ status: 'planned' });
    routeFake.setRoutes([route]);

    await expect(store.move(route, 'driving')).resolves.toMatchObject({
      status: 'driving',
    });

    expect(routeFake.getRoutes()).toMatchObject([{ status: 'driving' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('assign-a-visit', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'field-service/dispatch/assign-a-visit',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRouteRepositoryFake(),
        provideBookingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DispatchStore),
      api: TestBed.inject(ApiClientFake),
      routeFake: TestBed.inject(RouteRepositoryFake),
    };
  }
});
