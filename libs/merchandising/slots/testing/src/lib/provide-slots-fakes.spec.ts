import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import { provideSlotsFakes } from './provide-slots-fakes';

describe(provideSlotsFakes, () => {
  it('starts with a few promotions', async () => {
    TestBed.configureTestingModule({
      providers: [provideSlotsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SlotsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSlotsFakes({
          promotions: [promotionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PromotionRepositoryFake).getPromotions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSlotsFakes()] });
    TestBed.inject(PromotionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PromotionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
