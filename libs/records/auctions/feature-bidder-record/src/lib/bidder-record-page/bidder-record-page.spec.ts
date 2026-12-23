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
import { bidderTitle } from '@marketplace/entities/bidder/model';
import {
  bidderMother,
  provideBidderRepositoryFake,
  BidderRepositoryFake,
} from '@marketplace/entities/bidder/testing';
import { BidderRecordPage } from './bidder-record-page';

describe(BidderRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = bidderMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBidderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BidderRepositoryFake).setBidders([one]);
    TestBed.createComponent(BidderRecordPage);

    expect(
      (await screen.findAllByText(bidderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
