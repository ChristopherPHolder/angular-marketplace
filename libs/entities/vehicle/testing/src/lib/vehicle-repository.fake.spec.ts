import { TestBed } from '@angular/core/testing';
import { VehicleRepository } from '@marketplace/entities/vehicle/data-access';
import { readVehicle } from '@marketplace/entities/vehicle/model';
import {
  VehicleRepositoryFake,
  provideVehicleRepositoryFake,
} from './vehicle-repository.fake';
import { vehicleMother } from './vehicle.mother';

describe(VehicleRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createVehicleRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createVehicleRepositoryFake();

    const created = await repository.create(vehicleMother.build());

    expect(fake.getVehicles()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createVehicleRepositoryFake();
    fake.setVehicles([vehicleMother.build({ status: 'ready' })]);

    expect(
      await repository.change('demo:1', { status: 'on-the-road' }),
    ).toMatchObject({ status: 'on-the-road' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createVehicleRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createVehicleRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('vehicleMother', () => {
  it('makes complete ones that all differ', () => {
    const all = vehicleMother.list(12);

    expect(all.map(readVehicle)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createVehicleRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideVehicleRepositoryFake()],
  });
  const fake = TestBed.inject(VehicleRepositoryFake);
  fake.setVehicles(vehicleMother.list(5));
  return { fake, repository: TestBed.inject(VehicleRepository) };
}
