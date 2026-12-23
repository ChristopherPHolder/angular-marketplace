import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import { provideSupplierDiscoveryFakes } from './provide-supplier-discovery-fakes';

describe(provideSupplierDiscoveryFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierDiscoveryFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierDiscoveryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierDiscoveryFakes({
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
      providers: [provideSupplierDiscoveryFakes()],
    });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
