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
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { RenterChecksStore } from './renter-checks-store';

describe(RenterChecksStore, () => {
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
      'submit-renter-documents',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rentals/renter-checks/submit-renter-documents',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/rentals/renter-checks/set-renter-requirements';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-renter-requirements'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-renter-requirements', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideUserRepositoryFake(),
        provideCertificateRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RenterChecksStore),
      api: TestBed.inject(ApiClientFake),
      certificateFake: TestBed.inject(CertificateRepositoryFake),
    };
  }
});
