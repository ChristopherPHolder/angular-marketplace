import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { SupplierPortalStore } from './supplier-portal-store';

describe(SupplierPortalStore, () => {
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
      store.steps(purchaseOrderMother.build({ status: 'waiting' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
    expect(store.steps(purchaseOrderMother.build({ status: 'draft' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, purchaseOrderFake } = createStore();
    const purchaseOrder = purchaseOrderMother.build({ status: 'waiting' });
    purchaseOrderFake.setPurchaseOrders([purchaseOrder]);

    await expect(store.move(purchaseOrder, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(purchaseOrderFake.getPurchaseOrders()).toMatchObject([
      { status: 'approved' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'confirm-a-buyer-order',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sourcing/supplier-portal/confirm-a-buyer-order',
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
        provideSupplierRepositoryFake(),
        providePurchaseOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SupplierPortalStore),
      api: TestBed.inject(ApiClientFake),
      purchaseOrderFake: TestBed.inject(PurchaseOrderRepositoryFake),
    };
  }
});
