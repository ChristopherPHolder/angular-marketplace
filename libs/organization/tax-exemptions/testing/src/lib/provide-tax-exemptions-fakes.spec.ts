import { TestBed } from '@angular/core/testing';
import { CertificateRepository } from '@marketplace/entities/certificate/data-access';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import { provideTaxExemptionsFakes } from './provide-tax-exemptions-fakes';

describe(provideTaxExemptionsFakes, () => {
  it('starts with a few certificates', async () => {
    TestBed.configureTestingModule({
      providers: [provideTaxExemptionsFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TaxExemptionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTaxExemptionsFakes({
          certificates: [certificateMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CertificateRepositoryFake).getCertificates(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideTaxExemptionsFakes()],
    });
    TestBed.inject(CertificateRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CertificateRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
