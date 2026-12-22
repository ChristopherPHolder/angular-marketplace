import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CatalogGapsWidget } from './catalog-gaps-widget';

describe(CatalogGapsWidget, () => {
  it('names what most sellers leave out', async () => {
    openWidget({ size: '43' });

    expect(await screen.findByText('0 of 2')).toBeTruthy();
    expect(screen.getByText('Color')).toBeTruthy();
    expect(screen.queryByText('Size')).toBeNull();
  });

  it('is happy when nothing is missing', async () => {
    openWidget({ size: '43', color: 'green' });

    expect(await screen.findByText(/answers everything/)).toBeTruthy();
  });

  function openWidget(attributes: Record<string, string>) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideListingRepositoryFake()],
    });
    TestBed.inject(ListingRepositoryFake).setListings(
      listingMother.list(2, { type: 'sneaker', attributes }),
    );
    TestBed.createComponent(CatalogGapsWidget);
  }
});
