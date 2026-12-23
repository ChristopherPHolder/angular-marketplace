import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { auctionSaleTitle } from '@marketplace/entities/auction-sale/model';
import {
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
  AuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { AuctionSalesPage } from './auction-sales-page';

describe(AuctionSalesPage, () => {
  it('shows what there is', async () => {
    const one = auctionSaleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAuctionSaleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AuctionSaleRepositoryFake).setAuctionSales([one]);
    TestBed.createComponent(AuctionSalesPage);

    expect(
      (await screen.findAllByText(auctionSaleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
