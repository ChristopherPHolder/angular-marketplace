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
import { bidTitle } from '@marketplace/entities/bid/model';
import {
  bidMother,
  provideBidRepositoryFake,
  BidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { BidRecordPage } from './bid-record-page';

describe(BidRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = bidMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBidRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BidRepositoryFake).setBids([one]);
    TestBed.createComponent(BidRecordPage);

    expect((await screen.findAllByText(bidTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
