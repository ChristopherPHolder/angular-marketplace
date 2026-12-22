import { TestBed } from '@angular/core/testing';
import { OfferRepository } from '@marketplace/entities/offer/data-access';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { provideOffersFakes } from './provide-offers-fakes';

describe(provideOffersFakes, () => {
  it('starts with a few offers', async () => {
    TestBed.configureTestingModule({ providers: [provideOffersFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(OffersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideOffersFakes({ offers: [offerMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(OfferRepositoryFake).getOffers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideOffersFakes()] });
    TestBed.inject(OfferRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(OfferRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
