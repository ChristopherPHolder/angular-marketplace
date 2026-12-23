import { TestBed } from '@angular/core/testing';
import { VehicleRepository } from '@marketplace/entities/vehicle/data-access';
import {
  VehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { provideVehiclesFakes } from './provide-vehicles-fakes';

describe(provideVehiclesFakes, () => {
  it('starts with a few vehicles', async () => {
    TestBed.configureTestingModule({ providers: [provideVehiclesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(VehiclesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVehiclesFakes({
          vehicles: [vehicleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(VehicleRepositoryFake).getVehicles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideVehiclesFakes()] });
    TestBed.inject(VehicleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(VehicleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
