import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { GoodwillStore } from './goodwill-store';

describe(GoodwillStore, () => {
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
      store.steps(promotionMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'ended', label: 'End it', isFinal: true });
    expect(store.steps(promotionMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, promotionFake } = createStore();
    const promotion = promotionMother.build({ status: 'planned' });
    promotionFake.setPromotions([promotion]);

    await expect(store.move(promotion, 'ended')).resolves.toMatchObject({
      status: 'ended',
    });

    expect(promotionFake.getPromotions()).toMatchObject([{ status: 'ended' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('offer-goodwill', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'customers/goodwill/offer-goodwill',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/customers/goodwill/goodwill';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('goodwill'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('goodwill', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePromotionRepositoryFake(),
        provideUserRepositoryFake(),
        provideOrderRepositoryFake(),
        provideConversationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(GoodwillStore),
      api: TestBed.inject(ApiClientFake),
      promotionFake: TestBed.inject(PromotionRepositoryFake),
    };
  }
});
