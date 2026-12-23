import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  RouteRepositoryFake,
  provideRouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { provideShiftRepositoryFake } from '@marketplace/entities/shift/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { provideVehicleRepositoryFake } from '@marketplace/entities/vehicle/testing';
import { RoutesStore } from './routes-store';

describe(RoutesStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouteRepositoryFake(),
        provideShipmentRepositoryFake(),
        provideUserRepositoryFake(),
        provideShiftRepositoryFake(),
        provideVehicleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RoutesStore),
      routeFake: TestBed.inject(RouteRepositoryFake),
    };
  }
});
