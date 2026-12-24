import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { ListingCard } from './listing-card/listing-card';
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
