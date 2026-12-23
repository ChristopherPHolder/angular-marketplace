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
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  listingMother,
  provideListingRepositoryFake,
  ListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ListingRecordPage } from './listing-record-page';

describe(ListingRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = listingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideListingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings([one]);
    TestBed.createComponent(ListingRecordPage);

    expect(
      (await screen.findAllByText(listingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
