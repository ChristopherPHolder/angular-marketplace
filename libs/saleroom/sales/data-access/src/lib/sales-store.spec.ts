import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { SalesStore } from './sales-store';

describe(SalesStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(auctionSaleMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'open', label: 'Open again' });
    expect(store.steps(auctionSaleMother.build({ status: 'settled' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, auctionSaleFake } = createStore();
    const auctionSale = auctionSaleMother.build({ status: 'planned' });
    auctionSaleFake.setAuctionSales([auctionSale]);

    await expect(store.move(auctionSale, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(auctionSaleFake.getAuctionSales()).toMatchObject([
      { status: 'open' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAuctionSaleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SalesStore),
      auctionSaleFake: TestBed.inject(AuctionSaleRepositoryFake),
    };
  }
});
