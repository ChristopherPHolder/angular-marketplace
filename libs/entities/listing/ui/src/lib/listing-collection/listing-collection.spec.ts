import { Binding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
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
    'chips',
    'photo',
  ])('shows every listing as “%s”', async (card) => {
    mountCollection([inputBinding('card', () => card)]);

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Garden room')).toBeInstanceOf(HTMLElement);
  });

  it.each<ListingCardName>(['card', 'minimal', 'row'])(
    'says as “%s” to ask for the price where there is none',
    async (card) => {
      mountCollection(
        [inputBinding('card', () => card)],
        [
          listingMother.build({
            price: { amount: 0, currency: 'EUR' },
            saleMode: 'contact',
            previousPrice: undefined,
          }),
        ],
      );

      expect(await screen.findByText('Price on request')).toBeTruthy();
      expect(document.body.textContent).not.toContain('€');
    },
  );

  it('shows more of a listing right here, and goes away again', async () => {
    mountCollection([
      inputBinding('card', () => 'chips'),
      inputBinding('buttons', () => true),
      inputBinding('quickView', () => true),
    ]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Quick view: Harbour loft' }),
    );

    const more = await screen.findByRole('link', {
      name: 'See all of it',
      hidden: true,
    });
    expect(more.getAttribute('href')).toBe('/orbit/listing/details/demo:1');
    await userEvent.click(more);
    await expect
      .poll(() =>
        screen.queryByRole('link', { name: 'See all of it', hidden: true }),
      )
      .toBeNull();
  });

  function mountCollection(
    bindings: readonly Binding[] = [],
    listings = [
      listingMother.build({ id: 'demo:1', title: 'Harbour loft' }),
      listingMother.build({ id: 'demo:2', title: 'Garden room' }),
    ],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideActionsFake(),
        provideFieldRegistryFake(),
        provideMarket({ market: 'orbit' }),
      ],
    });
    TestBed.createComponent(ListingCollection, {
      bindings: [
        inputBinding('label', () => 'Homes'),
        inputBinding('all', () => listings),
        ...bindings,
      ],
    });
  }
});
