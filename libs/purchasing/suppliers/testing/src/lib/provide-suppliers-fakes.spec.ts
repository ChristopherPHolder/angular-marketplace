import { TestBed } from '@angular/core/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { provideSuppliersFakes } from './provide-suppliers-fakes';

describe(provideSuppliersFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({ providers: [provideSuppliersFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SuppliersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSuppliersFakes({
          suppliers: [supplierMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SupplierRepositoryFake).getSuppliers()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSuppliersFakes()] });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
