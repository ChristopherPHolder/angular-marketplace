import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { DropshipStore } from './dropship-store';

describe(DropshipStore, () => {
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
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DropshipStore),
      supplierFake: TestBed.inject(SupplierRepositoryFake),
    };
  }
});
