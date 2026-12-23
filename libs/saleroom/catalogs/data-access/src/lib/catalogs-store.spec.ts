import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { provideLotRepositoryFake } from '@marketplace/entities/lot/testing';
import { CatalogsStore } from './catalogs-store';

describe(CatalogsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, auctionSaleFake } = createStore();
    auctionSaleFake.setAuctionSales(auctionSaleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, auctionSaleFake } = createStore();
    auctionSaleFake.setAuctionSales(auctionSaleMother.list(4));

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
      store: TestBed.inject(CatalogsStore),
      auctionSaleFake: TestBed.inject(AuctionSaleRepositoryFake),
    };
  }
});
