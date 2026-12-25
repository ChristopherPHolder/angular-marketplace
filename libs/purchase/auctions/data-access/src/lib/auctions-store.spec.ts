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
  it('says when it is outbid', async () => {
    const { store } = createStore();

    await store.add(bidMother.build({ status: 'leading' }));
    expect(TestBed.inject(Notifications).open()).toEqual([]);

    await store.add(bidMother.build({ status: 'outbid' }));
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
