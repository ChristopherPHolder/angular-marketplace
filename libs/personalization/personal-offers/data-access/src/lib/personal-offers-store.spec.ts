import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { PersonalOffersStore } from './personal-offers-store';

describe(PersonalOffersStore, () => {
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
    ).toContainEqual({ value: 'planned', label: 'Plan it' });
    expect(store.steps(promotionMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, promotionFake } = createStore();
    const promotion = promotionMother.build({ status: 'draft' });
    promotionFake.setPromotions([promotion]);

    await expect(store.move(promotion, 'planned')).resolves.toMatchObject({
      status: 'planned',
    });

    expect(promotionFake.getPromotions()).toMatchObject([
      { status: 'planned' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('cap-offer-spend', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'personalization/personal-offers/cap-offer-spend',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePromotionRepositoryFake(),
        provideSegmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PersonalOffersStore),
      api: TestBed.inject(ApiClientFake),
      promotionFake: TestBed.inject(PromotionRepositoryFake),
    };
  }
});
