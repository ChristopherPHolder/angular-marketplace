import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ListingChipCard } from './listing-chip-card';

describe(ListingChipCard, () => {
  it('has a chip for every fact, and labels on the picture', async () => {
    const listing = listingMother.build({
      title: 'Comet',
      type: 'boat',
      status: 'live',
      sponsored: true,
      saleMode: 'fixed-price',
      price: { amount: 65000, currency: 'USD' },
      sellerName: 'Harbour & Pine',
      attributes: { kind: 'Yacht', offer: 'For sale', hidden: 'Secret' },
    });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideFieldRegistryFake(),
        provideMarket({
          market: 'orbit',
          selling: { currencies: ['MXN', 'USD'] },
          catalog: {
            boat: {
              label: 'Boat',
              attributes: [
                { name: 'kind', label: 'Kind', type: 'text', onCard: true },
                {
                  name: 'offer',
                  label: 'Offer',
                  type: 'text',
                  onPicture: true,
                },
                { name: 'hidden', label: 'Hidden', type: 'text' },
              ],
            },
          },
        }),
      ],
    });
    TestBed.createComponent(ListingChipCard, {
      bindings: [
        inputBinding('listing', () => listing),
        inputBinding('seller', () => true),
      ],
    });

    await screen.findByText('Yacht');
    expect(
      screen.getAllByRole('listitem').map((chip) => chip.textContent?.trim()),
    ).toEqual(['(USD)', 'Yacht']);
    for (const words of ['Featured', 'For sale', '$65,000', 'Harbour & Pine'])
      expect(screen.getByText(words)).toBeTruthy();
    expect(screen.queryByText('Secret')).toBeNull();
  });
});
