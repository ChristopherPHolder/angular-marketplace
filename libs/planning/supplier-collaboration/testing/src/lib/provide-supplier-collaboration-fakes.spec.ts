import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';
import { provideSupplierCollaborationFakes } from './provide-supplier-collaboration-fakes';

describe(provideSupplierCollaborationFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierCollaborationFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierCollaborationStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierCollaborationFakes({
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
      providers: [provideSupplierCollaborationFakes()],
    });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
