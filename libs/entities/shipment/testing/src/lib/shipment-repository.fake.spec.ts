import { TestBed } from '@angular/core/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import { readShipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
} from './shipment-repository.fake';
import { shipmentMother } from './shipment.mother';

describe(ShipmentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createShipmentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createShipmentRepositoryFake();

    const created = await repository.create(shipmentMother.build());

    expect(fake.getShipments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createShipmentRepositoryFake();
    fake.setShipments([shipmentMother.build({ status: 'preparing' })]);

    await expect(
      repository.change('demo:1', { status: 'delayed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'sent' })).toMatchObject(
      { status: 'sent' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createShipmentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createShipmentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('shipmentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = shipmentMother.list(12);

    expect(all.map(readShipment)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createShipmentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideShipmentRepositoryFake()],
  });
  const fake = TestBed.inject(ShipmentRepositoryFake);
  fake.setShipments(shipmentMother.list(5));
  return { fake, repository: TestBed.inject(ShipmentRepository) };
}
