import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ListingPagePreviewWidget } from './listing-page-preview-widget';

describe(ListingPagePreviewWidget, () => {
  it('opens a listing of the kind', async () => {
    const [listing] = openWidget(1);

    const frame = await screen.findByTitle<HTMLIFrameElement>(
      'Preview of the market',
    );
    expect(decodeURIComponent(new URL(frame.src).pathname)).toContain(
      `listing/details/${listing.id}`,
    );
  });

  it('says why there is nothing to see', async () => {
    openWidget(0);

    expect(await screen.findByText('No listing of this kind yet')).toBeTruthy();
  });

  function openWidget(count: number) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideListingRepositoryFake()],
    });
    const listings = listingMother.list(count, { type: 'sneaker' });
    TestBed.inject(ListingRepositoryFake).setListings(listings);
    TestBed.createComponent(ListingPagePreviewWidget);
    return listings;
  }
});
