import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import { providePersonalOffersFakes } from './provide-personal-offers-fakes';

describe(providePersonalOffersFakes, () => {
  it('starts with a few promotions', async () => {
    TestBed.configureTestingModule({
      providers: [providePersonalOffersFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PersonalOffersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePersonalOffersFakes({
          promotions: [promotionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PromotionRepositoryFake).getPromotions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [providePersonalOffersFakes()],
    });
    TestBed.inject(PromotionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PromotionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
