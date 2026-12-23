import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CertificateRepository } from '@marketplace/entities/certificate/data-access';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { provideGreenClaimsFakes } from './provide-green-claims-fakes';

describe(provideGreenClaimsFakes, () => {
  it('starts with a few certificates', async () => {
    TestBed.configureTestingModule({
      providers: [provideGreenClaimsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GreenClaimsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGreenClaimsFakes({
          certificates: [certificateMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CertificateRepositoryFake).getCertificates(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGreenClaimsFakes()] });
    TestBed.inject(CertificateRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CertificateRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
