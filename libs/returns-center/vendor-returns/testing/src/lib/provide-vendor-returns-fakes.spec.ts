import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import { provideVendorReturnsFakes } from './provide-vendor-returns-fakes';

describe(provideVendorReturnsFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideVendorReturnsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(VendorReturnsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVendorReturnsFakes({
          suppliers: [supplierMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SupplierRepositoryFake).getSuppliers()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideVendorReturnsFakes()],
    });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
