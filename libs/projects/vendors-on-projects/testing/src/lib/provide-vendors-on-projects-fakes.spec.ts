import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import { provideVendorsOnProjectsFakes } from './provide-vendors-on-projects-fakes';

describe(provideVendorsOnProjectsFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideVendorsOnProjectsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(VendorsOnProjectsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVendorsOnProjectsFakes({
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
      providers: [provideVendorsOnProjectsFakes()],
    });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
