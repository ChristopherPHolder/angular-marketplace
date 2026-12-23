import { TestBed } from '@angular/core/testing';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { SpinAndWinStore } from '@marketplace/marketing/spin-and-win/data-access';
import { provideSpinAndWinFakes } from './provide-spin-and-win-fakes';

describe(provideSpinAndWinFakes, () => {
  it('starts with a few promotions', async () => {
    TestBed.configureTestingModule({ providers: [provideSpinAndWinFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SpinAndWinStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSpinAndWinFakes({
          promotions: [promotionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PromotionRepositoryFake).getPromotions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSpinAndWinFakes()] });
    TestBed.inject(PromotionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PromotionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
