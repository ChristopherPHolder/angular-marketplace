import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListingCard } from './listing-card/listing-card';
import { ListingHeader } from './listing-header/listing-header';
import { ListingHoverCard } from './listing-hover-card/listing-hover-card';
import { ListingLabel } from './listing-label/listing-label';
import { ListingPicker } from './listing-picker/listing-picker';
import { ListingRow } from './listing-row/listing-row';
import { ListingSkeleton } from './listing-skeleton/listing-skeleton';
import { ListingSummary } from './listing-summary/listing-summary';
import { ListingTile } from './listing-tile/listing-tile';
import { ListingOverlayCard } from './listing-overlay-card/listing-overlay-card';
import { ListingHorizontalCard } from './listing-horizontal-card/listing-horizontal-card';
import { ListingMinimalCard } from './listing-minimal-card/listing-minimal-card';
import { ListingDetailedCard } from './listing-detailed-card/listing-detailed-card';
import { ListingPriceFirstCard } from './listing-price-first-card/listing-price-first-card';
import { ListingSellerFirstCard } from './listing-seller-first-card/listing-seller-first-card';
import { ListingVideoCard } from './listing-video-card/listing-video-card';
import { ListingSwipeableCard } from './listing-swipeable-card/listing-swipeable-card';
import { ListingAuctionCard } from './listing-auction-card/listing-auction-card';
import { ListingRentalCard } from './listing-rental-card/listing-rental-card';
import { ListingJobCard } from './listing-job-card/listing-job-card';
import { ListingTicketCard } from './listing-ticket-card/listing-ticket-card';
import { ListingServiceCard } from './listing-service-card/listing-service-card';
import { ListingPropertyCard } from './listing-property-card/listing-property-card';
import { ListingVehicleCard } from './listing-vehicle-card/listing-vehicle-card';
import { ListingGroceryCard } from './listing-grocery-card/listing-grocery-card';
import { ListingDealCard } from './listing-deal-card/listing-deal-card';
import { ListingSoldCard } from './listing-sold-card/listing-sold-card';
import { ListingSponsoredCard } from './listing-sponsored-card/listing-sponsored-card';
import { ListingDigitalCard } from './listing-digital-card/listing-digital-card';
import { ListingComparisonCard } from './listing-comparison-card/listing-comparison-card';
import { ListingMapPin } from './listing-map-pin/listing-map-pin';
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

  it('is the heading of its page', async () => {
    mount(ListingHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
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

  it('lists everything known, and leaves out the rest', async () => {
    mount(ListingSummary);

    expect((await screen.findAllByText('Published')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ListingHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const listings = [
      listingMother.build({ id: 'demo:1', title: 'Comet', status: 'draft' }),
      listingMother.build({ id: 'demo:2', title: 'Zephyr', status: 'draft' }),
    ];
    TestBed.createComponent(ListingPicker, {
      bindings: [
        inputBinding('listings', () => listings),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ListingSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading listings');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });

  it.each<[string, Type<unknown>, string]>([
    ['overlay card', ListingOverlayCard, '€120'],
    ['horizontal card', ListingHorizontalCard, 'Fennel & Finch'],
    ['minimal card', ListingMinimalCard, '€120'],
    ['detailed card', ListingDetailedCard, 'Draft'],
    ['price-first card', ListingPriceFirstCard, '€120'],
    ['seller-first card', ListingSellerFirstCard, 'Fennel & Finch'],
    ['video card', ListingVideoCard, '€120'],
    ['swipeable card', ListingSwipeableCard, '3 pictures'],
    ['auction card', ListingAuctionCard, 'bids'],
    ['rental card', ListingRentalCard, 'Eastmere'],
    ['job card', ListingJobCard, 'Fennel & Finch'],
    ['ticket card', ListingTicketCard, 'left'],
    ['service card', ListingServiceCard, 'from'],
    ['property card', ListingPropertyCard, 'Eastmere'],
    ['vehicle card', ListingVehicleCard, '€120'],
    ['grocery card', ListingGroceryCard, '€120'],
    ['deal card', ListingDealCard, 'left'],
    ['sold card', ListingSoldCard, 'Sold'],
    ['sponsored card', ListingSponsoredCard, 'Sponsored'],
    ['digital card', ListingDigitalCard, 'Ready to download at once'],
    ['comparison card', ListingComparisonCard, '€120'],
    ['map pin', ListingMapPin, '€120'],
  ])('has a %s that shows and links to it', async (_, card, shows) => {
    mount(card, 'somewhere');

    expect(await screen.findByRole('link', { name: /Comet/ })).toHaveProperty(
      'pathname',
      '/orbit/somewhere',
    );
    expect(document.body.textContent).toContain(shows);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const listing = listingMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'live' }),
    price: { amount: 120, currency: 'EUR' },
    publishedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('listing', () => listing)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
