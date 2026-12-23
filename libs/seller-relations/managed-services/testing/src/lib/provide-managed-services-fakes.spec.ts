import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PartnerRepository } from '@marketplace/entities/partner/data-access';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import { provideManagedServicesFakes } from './provide-managed-services-fakes';

describe(provideManagedServicesFakes, () => {
  it('starts with a few partners', async () => {
    TestBed.configureTestingModule({
      providers: [provideManagedServicesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ManagedServicesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideManagedServicesFakes({
          partners: [partnerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PartnerRepositoryFake).getPartners()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideManagedServicesFakes()],
    });
    TestBed.inject(PartnerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PartnerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
