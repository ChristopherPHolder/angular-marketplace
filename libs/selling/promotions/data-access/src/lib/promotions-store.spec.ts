import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { PromotionsStore } from './promotions-store';

describe(PromotionsStore, () => {
  it('asks only for what the seller gives', async () => {
    const { store, fake } = createStore();
    const asked = vi.spyOn(fake, 'list');

    TestBed.runInInjectionContext(() =>
      store.list(() => ({ filters: { status: 'active' } })),
    );

    await expect
      .poll(() => asked.mock.calls[0]?.[0])
      .toMatchObject({ side: 'selling', filters: { status: 'active' } });
  });

  it('lists again after something changed', async () => {
    const { store, fake } = createStore();
    fake.setPromotions(promotionMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove('demo:2');

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('starts one today that was planned for later', async () => {
    const { store, fake } = createStore();
    const planned = promotionMother.build({
      status: 'planned',
      startsAt: '2026-03-20T00:00:00.000Z',
    });
    fake.setPromotions([planned]);
    const now = new Date('2026-03-09T12:00:00.000Z');

    await store.move(planned, 'active', now);

    expect(fake.getPromotions()).toMatchObject([
      { status: 'active', startsAt: '2026-03-09T12:00:00.000Z' },
    ]);
  });

  it('goes on after a break without another first day', async () => {
    const { store, fake } = createStore();
    const paused = promotionMother.build({
      status: 'paused',
      startsAt: '2026-03-01T00:00:00.000Z',
    });
    fake.setPromotions([paused]);

    await store.move(paused, 'active', new Date('2026-03-09T12:00:00.000Z'));

    expect(fake.getPromotions()).toMatchObject([
      { status: 'active', startsAt: '2026-03-01T00:00:00.000Z' },
    ]);
  });

  it('writes one anew without what it no longer has', async () => {
    const { store, fake } = createStore();
    const { id, name, kind, startsAt, endsAt } = promotionMother.build({
      code: 'SPRING10',
    });
    fake.setPromotions([promotionMother.build({ id, code: 'SPRING10' })]);

    await store.replace(id, { name, kind, startsAt, endsAt, code: undefined });

    expect(fake.getPromotions()).toHaveLength(1);
    expect(fake.getPromotions()[0].code).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePromotionRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PromotionsStore),
      fake: TestBed.inject(PromotionRepositoryFake),
    };
  }
});
