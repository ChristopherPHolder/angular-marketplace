import { Binding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { ListingCardName, ListingCollection } from './listing-collection';

describe(ListingCollection, () => {
  it('leads to the page of each listing', async () => {
    mountCollection([inputBinding('link', () => 'listing/details')]);

    const link = await screen.findByRole('link', { name: 'Harbour loft' });

    expect(link.getAttribute('href')).toBe('/orbit/listing/details/demo:1');
  });

  it('leads nowhere without a page', async () => {
    mountCollection();

    await screen.findByText('Harbour loft');

    expect(screen.queryByRole('link')).toBeNull();
  });

  it.each<ListingCardName>([
    'card',
    'minimal',
    'overlay',
    'row',
    'horizontal',
    'detailed',
  ])('shows every listing as “%s”', async (card) => {
    mountCollection([inputBinding('card', () => card)]);

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Garden room')).toBeInstanceOf(HTMLElement);
  });

  function mountCollection(bindings: readonly Binding[] = []) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
    const listings = [
      listingMother.build({ id: 'demo:1', title: 'Harbour loft' }),
      listingMother.build({ id: 'demo:2', title: 'Garden room' }),
    ];
    TestBed.createComponent(ListingCollection, {
      bindings: [
        inputBinding('label', () => 'Homes'),
        inputBinding('listings', () => listings),
        ...bindings,
      ],
    });
  }
});
