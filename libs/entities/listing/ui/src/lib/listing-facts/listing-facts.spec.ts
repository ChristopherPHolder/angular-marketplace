import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { ListingFacts } from './listing-facts';

describe(ListingFacts, () => {
  it('starts with what the catalog knows about its kind', async () => {
    mountFacts({ type: 'apartment', attributes: createApartmentValues() });

    await screen.findByText('Rooms');
    expect(readLabels().slice(0, 2)).toEqual(['Rooms', 'Floor area']);
  });

  it('says only what everybody knows about a kind the market doesn’t', async () => {
    mountFacts({ type: 'castle', attributes: createApartmentValues() });

    await screen.findByText('Seller');
    expect(readLabels()).not.toContain('Rooms');
  });

  it('leads to the seller and to more of the same', async () => {
    mountFacts({ sellerId: 'demo:7', sellerName: 'Harbour Homes' });

    expect(
      await screen.findByRole('link', { name: 'Harbour Homes' }),
    ).toHaveProperty('pathname', '/orbit/listing/sellers/demo:7');
  });
});

const readLabels = () =>
  screen.getAllByRole('term').map(({ textContent }) => textContent.trim());

function mountFacts(changes: Partial<Listing>) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideFieldRegistryFake(),
      provideMarket({ market: 'orbit', catalog: { apartment } }),
    ],
  });
  const listing = listingMother.build(changes);
  TestBed.createComponent(ListingFacts, {
    bindings: [inputBinding('listing', () => listing)],
  });
}
