import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePurchaseOrderRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      purchaseOrderFake: TestBed.inject(PurchaseOrderRepositoryFake),
    };
  }
});
