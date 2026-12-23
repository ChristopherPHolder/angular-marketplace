import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import {
  BidderRepositoryFake,
  bidderMother,
  provideBidderRepositoryFake,
} from '@marketplace/entities/bidder/testing';
import { BiddersStore } from './bidders-store';

describe(BiddersStore, () => {
  it('lists again after something was removed', async () => {
    const { store, bidderFake } = createStore();
    bidderFake.setBidders(bidderMother.list(3));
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
      store.steps(bidderMother.build({ status: 'registered' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
  });

  it('takes a step', async () => {
    const { store, bidderFake } = createStore();
    const bidder = bidderMother.build({ status: 'registered' });
    bidderFake.setBidders([bidder]);

    await expect(store.move(bidder, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(bidderFake.getBidders()).toMatchObject([{ status: 'approved' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('register-to-bid', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'saleroom/bidders/register-to-bid',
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
        provideBidderRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BiddersStore),
      api: TestBed.inject(ApiClientFake),
      bidderFake: TestBed.inject(BidderRepositoryFake),
    };
  }
});
