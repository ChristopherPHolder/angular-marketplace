import { TestBed } from '@angular/core/testing';
import { PartnersStore } from '@marketplace/company-site/partners/data-access';
import { PartnerRepository } from '@marketplace/entities/partner/data-access';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import { providePartnersFakes } from './provide-partners-fakes';

describe(providePartnersFakes, () => {
  it('starts with a few partners', async () => {
    TestBed.configureTestingModule({ providers: [providePartnersFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PartnersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePartnersFakes({
          partners: [partnerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PartnerRepositoryFake).getPartners()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePartnersFakes()] });
    TestBed.inject(PartnerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PartnerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
