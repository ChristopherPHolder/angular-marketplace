import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import {
  BidRepositoryFake,
  bidMother,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { provideBidderRepositoryFake } from '@marketplace/entities/bidder/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideLotRepositoryFake } from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { AbsenteeBidsStore } from './absentee-bids-store';

describe(AbsenteeBidsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, bidFake } = createStore();
    bidFake.setBids(bidMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(bidMother.build({ status: 'leading' }))).toContainEqual({
      value: 'withdrawn',
      label: 'Withdraw',
      isFinal: true,
    });
    expect(store.steps(bidMother.build({ status: 'won' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, bidFake } = createStore();
    const bid = bidMother.build({ status: 'leading' });
    bidFake.setBids([bid]);

    await expect(store.move(bid, 'withdrawn')).resolves.toMatchObject({
      status: 'withdrawn',
    });

    expect(bidFake.getBids()).toMatchObject([{ status: 'withdrawn' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('leave-a-bid', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'saleroom/absentee-bids/leave-a-bid',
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
        provideBidRepositoryFake(),
        provideLotRepositoryFake(),
        provideListingRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
        provideBidderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AbsenteeBidsStore),
      api: TestBed.inject(ApiClientFake),
      bidFake: TestBed.inject(BidRepositoryFake),
    };
  }
});
