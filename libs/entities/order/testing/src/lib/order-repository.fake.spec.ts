import { TestBed } from '@angular/core/testing';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import { readOrder } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  provideOrderRepositoryFake,
} from './order-repository.fake';
import { orderMother } from './order.mother';

describe(OrderRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createOrderRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createOrderRepositoryFake();

    const created = await repository.create(orderMother.build());

    expect(fake.getOrders()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createOrderRepositoryFake();
    fake.setOrders([orderMother.build({ status: 'placed' })]);

    await expect(
      repository.change('demo:1', { status: 'preparing' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'paid' })).toMatchObject(
      { status: 'paid' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createOrderRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createOrderRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('orderMother', () => {
  it('makes complete ones that all differ', () => {
    const all = orderMother.list(12);

    expect(all.map(readOrder)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createOrderRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideOrderRepositoryFake()] });
  const fake = TestBed.inject(OrderRepositoryFake);
  fake.setOrders(orderMother.list(5));
  return { fake, repository: TestBed.inject(OrderRepository) };
}
