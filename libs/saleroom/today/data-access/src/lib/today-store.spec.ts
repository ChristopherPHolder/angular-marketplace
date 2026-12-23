import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
  it('lists again after something was removed', async () => {
    const { store, lotFake } = createStore();
    lotFake.setLots(lotMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, lotFake } = createStore();
    lotFake.setLots(lotMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAuctionSaleRepositoryFake(),
        provideLotRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      lotFake: TestBed.inject(LotRepositoryFake),
    };
  }
});
