import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { provideBidRepositoryFake } from '@marketplace/entities/bid/testing';
import { ReverseAuctionsStore } from './reverse-auctions-store';

describe(ReverseAuctionsStore, () => {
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
    expect(store.steps(auctionSaleMother.build({ status: 'closed' }))).toEqual(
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'set-up-a-reverse-auction',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sourcing/reverse-auctions/set-up-a-reverse-auction',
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
        provideAuctionSaleRepositoryFake(),
        provideBidRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReverseAuctionsStore),
      api: TestBed.inject(ApiClientFake),
      auctionSaleFake: TestBed.inject(AuctionSaleRepositoryFake),
    };
  }
});
