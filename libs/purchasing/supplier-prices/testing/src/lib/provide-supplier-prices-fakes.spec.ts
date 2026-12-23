import { TestBed } from '@angular/core/testing';
import { SupplierPriceRepository } from '@marketplace/entities/supplier-price/data-access';
import {
  SupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import { SupplierPricesStore } from '@marketplace/purchasing/supplier-prices/data-access';
import { provideSupplierPricesFakes } from './provide-supplier-prices-fakes';

describe(provideSupplierPricesFakes, () => {
  it('starts with a few supplier prices', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierPricesFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierPricesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierPricesFakes({
          supplierPrices: [supplierPriceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SupplierPriceRepositoryFake).getSupplierPrices(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierPricesFakes()],
    });
    TestBed.inject(SupplierPriceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierPriceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
