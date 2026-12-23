import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { VendorReturnsStore } from './vendor-returns-store';

describe(VendorReturnsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, supplierFake } = createStore();
    supplierFake.setSuppliers(supplierMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.suppliers(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.suppliers(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSupplierRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VendorReturnsStore),
      supplierFake: TestBed.inject(SupplierRepositoryFake),
    };
  }
});
