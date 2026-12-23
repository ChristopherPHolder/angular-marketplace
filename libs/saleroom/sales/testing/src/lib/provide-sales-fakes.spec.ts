import { TestBed } from '@angular/core/testing';
import { AuctionSaleRepository } from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';
import { provideSalesFakes } from './provide-sales-fakes';

describe(provideSalesFakes, () => {
  it('starts with a few auctions', async () => {
    TestBed.configureTestingModule({ providers: [provideSalesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SalesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSalesFakes({
          auctionSales: [auctionSaleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(AuctionSaleRepositoryFake).getAuctionSales(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSalesFakes()] });
    TestBed.inject(AuctionSaleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AuctionSaleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
