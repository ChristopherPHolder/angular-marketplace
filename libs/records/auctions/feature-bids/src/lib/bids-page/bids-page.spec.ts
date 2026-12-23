import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { bidTitle } from '@marketplace/entities/bid/model';
import {
  bidMother,
  provideBidRepositoryFake,
  BidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { BidsPage } from './bids-page';

describe(BidsPage, () => {
  it('shows what there is', async () => {
    const one = bidMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBidRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BidRepositoryFake).setBids([one]);
    TestBed.createComponent(BidsPage);

    expect((await screen.findAllByText(bidTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
