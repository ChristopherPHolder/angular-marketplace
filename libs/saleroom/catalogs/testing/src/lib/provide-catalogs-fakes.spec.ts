import { TestBed } from '@angular/core/testing';
import { AuctionSaleRepository } from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import { CatalogsStore } from '@marketplace/saleroom/catalogs/data-access';
import { provideCatalogsFakes } from './provide-catalogs-fakes';

describe(provideCatalogsFakes, () => {
  it('starts with a few auctions', async () => {
    TestBed.configureTestingModule({ providers: [provideCatalogsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CatalogsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogsFakes({
          auctionSales: [auctionSaleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(AuctionSaleRepositoryFake).getAuctionSales(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCatalogsFakes()] });
    TestBed.inject(AuctionSaleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AuctionSaleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
