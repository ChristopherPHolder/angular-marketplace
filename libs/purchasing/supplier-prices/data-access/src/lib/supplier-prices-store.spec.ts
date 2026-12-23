import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SupplierPriceRepositoryFake,
  provideSupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { SupplierPricesStore } from './supplier-prices-store';

describe(SupplierPricesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, supplierPriceFake } = createStore();
    supplierPriceFake.setSupplierPrices(supplierPriceMother.list(3));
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
      store.steps(supplierPriceMother.build({ status: 'asked' })),
    ).toContainEqual({ value: 'ended', label: 'End it', isFinal: true });
    expect(store.steps(supplierPriceMother.build({ status: 'ended' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, supplierPriceFake } = createStore();
    const supplierPrice = supplierPriceMother.build({ status: 'asked' });
    supplierPriceFake.setSupplierPrices([supplierPrice]);

    await expect(store.move(supplierPrice, 'ended')).resolves.toMatchObject({
      status: 'ended',
    });

    expect(supplierPriceFake.getSupplierPrices()).toMatchObject([
      { status: 'ended' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSupplierPriceRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SupplierPricesStore),
      supplierPriceFake: TestBed.inject(SupplierPriceRepositoryFake),
    };
  }
});
