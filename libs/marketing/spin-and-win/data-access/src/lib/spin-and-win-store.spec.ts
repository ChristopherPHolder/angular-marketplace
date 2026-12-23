import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { SpinAndWinStore } from './spin-and-win-store';

describe(SpinAndWinStore, () => {
  it('lists again after something was removed', async () => {
    const { store, promotionFake } = createStore();
    promotionFake.setPromotions(promotionMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(promotionMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(promotionMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, promotionFake } = createStore();
    const promotion = promotionMother.build({ status: 'draft' });
    promotionFake.setPromotions([promotion]);

    await expect(store.move(promotion, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(promotionFake.getPromotions()).toMatchObject([{ status: 'active' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePromotionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SpinAndWinStore),
      promotionFake: TestBed.inject(PromotionRepositoryFake),
    };
  }
});
