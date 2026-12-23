import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCertificateRepositoryFake } from '@marketplace/entities/certificate/testing';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { QualificationStore } from './qualification-store';

describe(QualificationStore, () => {
  it('lists again after something was removed', async () => {
    const { store, supplierFake } = createStore();
    supplierFake.setSuppliers(supplierMother.list(3));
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
      store.steps(supplierMother.build({ status: 'proposed' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
    expect(store.steps(supplierMother.build({ status: 'blocked' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, supplierFake } = createStore();
    const supplier = supplierMother.build({ status: 'proposed' });
    supplierFake.setSuppliers([supplier]);

    await expect(store.move(supplier, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(supplierFake.getSuppliers()).toMatchObject([{ status: 'approved' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'send-a-qualification-questionnaire',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sourcing/qualification/send-a-qualification-questionnaire',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSupplierRepositoryFake(),
        provideCertificateRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(QualificationStore),
      api: TestBed.inject(ApiClientFake),
      supplierFake: TestBed.inject(SupplierRepositoryFake),
    };
  }
});
