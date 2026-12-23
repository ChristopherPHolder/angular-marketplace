import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import { provideSupplierFootprintFakes } from './provide-supplier-footprint-fakes';

describe(provideSupplierFootprintFakes, () => {
  it('starts with a few forms', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierFootprintFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierFootprintStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierFootprintFakes({
          forms: [formMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierFootprintFakes()],
    });
    TestBed.inject(FormRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(FormRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
