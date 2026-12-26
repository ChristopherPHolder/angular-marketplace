import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { SponsoredListingsWidget } from './sponsored-listings-widget';

describe(SponsoredListingsWidget, () => {
  it('shows only what somebody pays for', async () => {
    mountSponsoredListings({
      listings: [
        listingMother.build({ title: 'Paid', status: 'live', sponsored: true }),
        listingMother.build({
          title: 'Free',
          status: 'live',
          sponsored: false,
        }),
      ],
    });

    await screen.findAllByText('Paid');
    expect(screen.queryByText('Free')).toBeNull();
  });

  it('has another order at every visit, where the market wants that', async () => {
    const titles = Array.from({ length: 9 }, (_, index) => `Boat ${index}`);
    mountSponsoredListings({
      listings: titles.map((title) =>
        listingMother.build({ title, status: 'live', sponsored: true }),
      ),
      options: { count: 9, order: 'by-chance', card: 'with-chips' },
    });
    const shown = () =>
      screen.queryAllByRole('link').map((link) => link.textContent?.trim());
    await expect.poll(() => shown().length).toBe(9);
    const first = shown();

    // Nine have so many orders that ten visits can't all have the same one.
    const orders = new Set([first.join()]);
    for (let visit = 0; visit < 10; visit++) {
      const other = TestBed.createComponent(SponsoredListingsWidget);
      await expect
        .poll(() => other.nativeElement.querySelectorAll('a').length)
        .toBe(9);
      orders.add(
        [...other.nativeElement.querySelectorAll('a')]
          .map((link: Element) => link.textContent?.trim())
          .join(),
      );
    }
    expect(orders.size).toBeGreaterThan(1);
  });

  function mountSponsoredListings({
    listings,
    ...placed
  }: Partial<PlacedWidget> & { readonly listings: readonly Listing[] }) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
        provideApiClientFake(),
        provideRouter([{ path: '**', children: [] }]),
        provideActionsFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).set(listings);
    TestBed.createComponent(SponsoredListingsWidget);
  }
});
