import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CertificateRepositoryFake,
  certificateMother,
  provideCertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { provideCoverRepositoryFake } from '@marketplace/entities/cover/testing';
import { CertificatesOfCoverStore } from './certificates-of-cover-store';

describe(CertificatesOfCoverStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, certificateFake } = createStore();
    certificateFake.setCertificates(certificateMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.certificates(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.certificates(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCertificateRepositoryFake(),
        provideCoverRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CertificatesOfCoverStore),
      certificateFake: TestBed.inject(CertificateRepositoryFake),
    };
  }
});
