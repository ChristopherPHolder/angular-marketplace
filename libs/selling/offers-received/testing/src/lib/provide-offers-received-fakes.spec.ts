import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { OfferRepository } from '@marketplace/entities/offer/data-access';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { OffersReceivedStore } from '@marketplace/selling/offers-received/data-access';
import { provideOffersReceivedFakes } from './provide-offers-received-fakes';

describe(provideOffersReceivedFakes, () => {
  it('starts with a few offers', async () => {
    TestBed.configureTestingModule({
      providers: [provideOffersReceivedFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(OffersReceivedStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideOffersReceivedFakes({
          offers: [offerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(OfferRepositoryFake).getOffers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideOffersReceivedFakes()],
    });
    TestBed.inject(OfferRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(OfferRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
