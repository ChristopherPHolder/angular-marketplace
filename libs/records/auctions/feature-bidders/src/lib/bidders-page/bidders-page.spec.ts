import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { bidderTitle } from '@marketplace/entities/bidder/model';
import {
  bidderMother,
  provideBidderRepositoryFake,
  BidderRepositoryFake,
} from '@marketplace/entities/bidder/testing';
import { BiddersPage } from './bidders-page';

describe(BiddersPage, () => {
  it('shows what there is', async () => {
    const one = bidderMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBidderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BidderRepositoryFake).setBidders([one]);
    TestBed.createComponent(BiddersPage);

    expect(
      (await screen.findAllByText(bidderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
