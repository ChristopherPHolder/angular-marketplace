import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CertificateRepositoryFake,
  certificateMother,
  provideCertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import { ProductFootprintStore } from './product-footprint-store';

describe(ProductFootprintStore, () => {
  it('lists again after something was removed', async () => {
    const { store, certificateFake } = createStore();
    certificateFake.setCertificates(certificateMother.list(3));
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
      store.steps(certificateMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'valid', label: 'Accept as valid' });
    expect(store.steps(certificateMother.build({ status: 'expired' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, certificateFake } = createStore();
    const certificate = certificateMother.build({ status: 'pending' });
    certificateFake.setCertificates([certificate]);

    await expect(store.move(certificate, 'valid')).resolves.toMatchObject({
      status: 'valid',
    });

    expect(certificateFake.getCertificates()).toMatchObject([
      { status: 'valid' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'declare-a-footprint',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sustainability/product-footprint/declare-a-footprint',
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
        provideItemRepositoryFake(),
        provideCertificateRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ProductFootprintStore),
      api: TestBed.inject(ApiClientFake),
      certificateFake: TestBed.inject(CertificateRepositoryFake),
    };
  }
});
