import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { ListingCard } from './listing-card/listing-card';
import { ListingChipCard } from './listing-chip-card/listing-chip-card';
import { ListingCollection } from './listing-collection/listing-collection';
import { ListingComparisonCard } from './listing-comparison-card/listing-comparison-card';
import { ListingDetailedCard } from './listing-detailed-card/listing-detailed-card';
import { ListingHorizontalCard } from './listing-horizontal-card/listing-horizontal-card';
import { ListingLabel } from './listing-label/listing-label';
import { ListingMinimalCard } from './listing-minimal-card/listing-minimal-card';
import { ListingOverlayCard } from './listing-overlay-card/listing-overlay-card';
import { ListingRow } from './listing-row/listing-row';
import { ListingSponsoredCard } from './listing-sponsored-card/listing-sponsored-card';
import { ListingTile } from './listing-tile/listing-tile';
import { provideRouter } from '@angular/router';

describe('the views of a listing', () => {
  it('shows a card with a link to it', async () => {
    mount(ListingCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ListingRow],
    ['tile', ListingTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ListingLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(ListingCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-listing-label')).toBeNull();
  });

  it.each<[string, Type<unknown>]>([
    ['card', ListingCard],
    ['tile', ListingTile],
    ['row', ListingRow],
  ])('has a %s that says to ask for the price', async (_, view) => {
    mount(view, 'somewhere', { isOnRequest: true });

    expect(await screen.findByText('Price on request')).toBeTruthy();
    expect(document.body.textContent).not.toContain('€');
  });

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

  it('shows more of a listing right here, and goes away again', async () => {
    const listing = listingMother.build({ id: 'demo:7', title: 'Comet' });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideActionsFake(),
        provideMarket({ market: 'orbit' }),
      ],
    });
    TestBed.createComponent(ListingCollection, {
      bindings: [
        inputBinding('listings', () => [listing]),
        inputBinding('label', () => 'Boats'),
        inputBinding('card', () => 'chips'),
        inputBinding('buttons', () => true),
        inputBinding('quickView', () => true),
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Quick view: Comet' }),
    );

    const more = await screen.findByRole('link', {
      name: 'See all of it',
      hidden: true,
    });
    expect(more.getAttribute('href')).toBe('/orbit/listing/details/demo:7');
    await userEvent.click(more);
    await expect
      .poll(() =>
        screen.queryByRole('link', { name: 'See all of it', hidden: true }),
      )
      .toBeNull();
  });

  it.each<[string, Type<unknown>, string]>([
    ['overlay card', ListingOverlayCard, '€120'],
    ['horizontal card', ListingHorizontalCard, 'Fennel & Finch'],
    ['minimal card', ListingMinimalCard, '€120'],
    ['detailed card', ListingDetailedCard, 'Draft'],
    ['sponsored card', ListingSponsoredCard, 'Sponsored'],
    ['comparison card', ListingComparisonCard, '€120'],
  ])('has a %s that shows and links to it', async (_, card, shows) => {
    mount(card, 'somewhere');

    expect(await screen.findByRole('link', { name: /Comet/ })).toHaveProperty(
      'pathname',
      '/orbit/somewhere',
    );
    expect(document.body.textContent).toContain(shows);
  });
});

function mount(
  view: Type<unknown>,
  link?: string,
  { isUsual = false, isOnRequest = false } = {},
) {
  const listing = listingMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'live' }),
    price: { amount: isOnRequest ? 0 : 120, currency: 'EUR' },
    ...(isOnRequest && { saleMode: 'contact', previousPrice: undefined }),
    publishedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('listing', () => listing)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
