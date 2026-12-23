import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  listingMother,
  provideListingRepositoryFake,
  ListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ListingsPage } from './listings-page';

describe(ListingsPage, () => {
  it('shows what there is', async () => {
    const one = listingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideListingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings([one]);
    TestBed.createComponent(ListingsPage);

    expect(
      (await screen.findAllByText(listingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
