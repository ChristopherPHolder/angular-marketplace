import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { GoodwillStore } from '@marketplace/customers/goodwill/data-access';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { provideGoodwillFakes } from './provide-goodwill-fakes';

describe(provideGoodwillFakes, () => {
  it('starts with a few promotions', async () => {
    TestBed.configureTestingModule({
      providers: [provideGoodwillFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GoodwillStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGoodwillFakes({
          promotions: [promotionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PromotionRepositoryFake).getPromotions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGoodwillFakes()] });
    TestBed.inject(PromotionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PromotionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
