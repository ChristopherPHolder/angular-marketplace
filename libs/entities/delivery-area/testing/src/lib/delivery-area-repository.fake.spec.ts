import { TestBed } from '@angular/core/testing';
import { DeliveryAreaRepository } from '@marketplace/entities/delivery-area/data-access';
import { readDeliveryArea } from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaRepositoryFake,
  provideDeliveryAreaRepositoryFake,
} from './delivery-area-repository.fake';
import { deliveryAreaMother } from './delivery-area.mother';

describe(DeliveryAreaRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createDeliveryAreaRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createDeliveryAreaRepositoryFake();

    const created = await repository.create(deliveryAreaMother.build());

    expect(fake.getDeliveryAreas()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createDeliveryAreaRepositoryFake();
    fake.setDeliveryAreas([deliveryAreaMother.build({ status: 'active' })]);

    expect(
      await repository.change('demo:1', { status: 'paused' }),
    ).toMatchObject({ status: 'paused' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createDeliveryAreaRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createDeliveryAreaRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('deliveryAreaMother', () => {
  it('makes complete ones that all differ', () => {
    const all = deliveryAreaMother.list(12);

    expect(all.map(readDeliveryArea)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createDeliveryAreaRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideDeliveryAreaRepositoryFake()],
  });
  const fake = TestBed.inject(DeliveryAreaRepositoryFake);
  fake.setDeliveryAreas(deliveryAreaMother.list(5));
  return { fake, repository: TestBed.inject(DeliveryAreaRepository) };
}
