import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  VehicleRepositoryFake,
  provideVehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';
import { VehiclesStore } from './vehicles-store';

describe(VehiclesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, vehicleFake } = createStore();
    vehicleFake.setVehicles(vehicleMother.list(3));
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
      store.steps(vehicleMother.build({ status: 'ready' })),
    ).toContainEqual({ value: 'workshop', label: 'Send to the workshop' });
    expect(store.steps(vehicleMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, vehicleFake } = createStore();
    const vehicle = vehicleMother.build({ status: 'ready' });
    vehicleFake.setVehicles([vehicle]);

    await expect(store.move(vehicle, 'workshop')).resolves.toMatchObject({
      status: 'workshop',
    });

    expect(vehicleFake.getVehicles()).toMatchObject([{ status: 'workshop' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideVehicleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VehiclesStore),
      vehicleFake: TestBed.inject(VehicleRepositoryFake),
    };
  }
});
