import { TestBed } from '@angular/core/testing';
import { BidRepository } from '@marketplace/entities/bid/data-access';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { provideAuctionsFakes } from './provide-auctions-fakes';

describe(provideAuctionsFakes, () => {
  it('starts with a few bids', async () => {
    TestBed.configureTestingModule({ providers: [provideAuctionsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AuctionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAuctionsFakes({ bids: [bidMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(BidRepositoryFake).getBids()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAuctionsFakes()] });
    TestBed.inject(BidRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BidRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
