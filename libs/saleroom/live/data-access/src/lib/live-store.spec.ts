import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideBidRepositoryFake } from '@marketplace/entities/bid/testing';
import { provideBidderRepositoryFake } from '@marketplace/entities/bidder/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { LiveStore } from './live-store';

describe(LiveStore, () => {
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
        provideApiClientFake(),
        provideBidRepositoryFake(),
        provideLotRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
        provideListingRepositoryFake(),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
        provideBidderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LiveStore),
      lotFake: TestBed.inject(LotRepositoryFake),
    };
  }
});
