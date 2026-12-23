import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { auctionSaleTitle } from '@marketplace/entities/auction-sale/model';
import {
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
  AuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { AuctionSaleRecordPage } from './auction-sale-record-page';

describe(AuctionSaleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = auctionSaleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAuctionSaleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AuctionSaleRepositoryFake).setAuctionSales([one]);
    TestBed.createComponent(AuctionSaleRecordPage);

    expect(
      (await screen.findAllByText(auctionSaleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
