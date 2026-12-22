import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  BidRepositoryFake,
  bidMother,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { AuctionsStore } from './auctions-store';

describe(AuctionsStore, () => {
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

  it('says when it is outbid', async () => {
    const { store } = createStore();

    await store.bid(bidMother.build({ status: 'leading' }));
    expect(TestBed.inject(Notifications).open()).toEqual([]);

    await store.bid(bidMother.build({ status: 'outbid' }));
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'auction.outbid' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBidRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AuctionsStore),
      bidFake: TestBed.inject(BidRepositoryFake),
    };
  }
});
