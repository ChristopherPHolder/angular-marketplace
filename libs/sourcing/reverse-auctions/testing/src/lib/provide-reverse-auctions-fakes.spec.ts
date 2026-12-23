import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AuctionSaleRepository } from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { provideReverseAuctionsFakes } from './provide-reverse-auctions-fakes';

describe(provideReverseAuctionsFakes, () => {
  it('starts with a few auctions', async () => {
    TestBed.configureTestingModule({
      providers: [provideReverseAuctionsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReverseAuctionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReverseAuctionsFakes({
          auctionSales: [auctionSaleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(AuctionSaleRepositoryFake).getAuctionSales(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideReverseAuctionsFakes()],
    });
    TestBed.inject(AuctionSaleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AuctionSaleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
