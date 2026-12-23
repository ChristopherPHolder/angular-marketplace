import { TestBed } from '@angular/core/testing';
import { PurchaseOrderRepository } from '@marketplace/entities/purchase-order/data-access';
import { readPurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
} from './purchase-order-repository.fake';
import { purchaseOrderMother } from './purchase-order.mother';

describe(PurchaseOrderRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPurchaseOrderRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPurchaseOrderRepositoryFake();

    const created = await repository.create(purchaseOrderMother.build());

    expect(fake.getPurchaseOrders()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPurchaseOrderRepositoryFake();
    fake.setPurchaseOrders([purchaseOrderMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'waiting' }),
    ).toMatchObject({ status: 'waiting' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPurchaseOrderRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPurchaseOrderRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('purchaseOrderMother', () => {
  it('makes complete ones that all differ', () => {
    const all = purchaseOrderMother.list(12);

    expect(all.map(readPurchaseOrder)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPurchaseOrderRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePurchaseOrderRepositoryFake()],
  });
  const fake = TestBed.inject(PurchaseOrderRepositoryFake);
  fake.setPurchaseOrders(purchaseOrderMother.list(5));
  return { fake, repository: TestBed.inject(PurchaseOrderRepository) };
}
