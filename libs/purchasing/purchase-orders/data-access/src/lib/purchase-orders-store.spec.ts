import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { PurchaseOrdersStore } from './purchase-orders-store';

describe(PurchaseOrdersStore, () => {
  it('lists again after something was removed', async () => {
    const { store, purchaseOrderFake } = createStore();
    purchaseOrderFake.setPurchaseOrders(purchaseOrderMother.list(3));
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
      store.steps(purchaseOrderMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(
      store.steps(purchaseOrderMother.build({ status: 'partly-received' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, purchaseOrderFake } = createStore();
    const purchaseOrder = purchaseOrderMother.build({ status: 'draft' });
    purchaseOrderFake.setPurchaseOrders([purchaseOrder]);

    await expect(store.move(purchaseOrder, 'cancelled')).resolves.toMatchObject(
      { status: 'cancelled' },
    );

    expect(purchaseOrderFake.getPurchaseOrders()).toMatchObject([
      { status: 'cancelled' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, purchaseOrderFake } = createStore();
    purchaseOrderFake.setPurchaseOrders(purchaseOrderMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    purchaseOrderFake.setPurchaseOrders(purchaseOrderMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'goods.received',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('order-goods', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'purchasing/purchase-orders/order-goods',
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
        providePurchaseOrderRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PurchaseOrdersStore),
      api: TestBed.inject(ApiClientFake),
      purchaseOrderFake: TestBed.inject(PurchaseOrderRepositoryFake),
    };
  }
});
