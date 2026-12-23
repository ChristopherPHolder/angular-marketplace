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
import { provideCoverRepositoryFake } from '@marketplace/entities/cover/testing';
import { CertificatesOfCoverStore } from './certificates-of-cover-store';

describe(CertificatesOfCoverStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, certificateFake } = createStore();
    certificateFake.setCertificates(certificateMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'issue-a-certificate',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'insurance/certificates-of-cover/issue-a-certificate',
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
        provideCertificateRepositoryFake(),
        provideCoverRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CertificatesOfCoverStore),
      api: TestBed.inject(ApiClientFake),
      certificateFake: TestBed.inject(CertificateRepositoryFake),
    };
  }
});
