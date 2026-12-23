import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideRepricingFakes } from '@marketplace/selling/repricing/testing';
import { PriceSuggestionWidget } from './price-suggestion-widget';

const lamp = (id: string, title: string, amount: number) =>
  listingMother.build({
    id,
    title,
    status: 'live',
    saleMode: 'fixed-price',
    bids: 0,
    categoryId: 'demo:lamps',
    price: { amount, currency: 'EUR' },
    previousPrice: undefined,
  });

describe(PriceSuggestionWidget, () => {
  it('starts with what is furthest off, and changes it at once', async () => {
    const { fake } = mountSuggestion([
      lamp('demo:1', 'Desk lamp', 105),
      lamp('demo:2', 'Harbour lamp', 115),
    ]);
    expect(await screen.findByText('Harbour lamp')).toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('button', { name: 'Make it €93' }));

    await expect
      .poll(() => fake.getListings()[1])
      .toMatchObject({ price: { amount: 93 } });
  });

  it('is only about the listing of the page it is on', async () => {
    mountSuggestion(
      [lamp('demo:1', 'Desk lamp', 105), lamp('demo:2', 'Harbour lamp', 115)],
      { listingId: 'demo:1' },
    );

    expect(await screen.findByText('Desk lamp')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: /See all/ })).toBeNull();
  });

  it('says when everything is fine', async () => {
    mountSuggestion([lamp('demo:1', 'Desk lamp', 92)]);

    expect(await screen.findByText('Your prices are fine')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountSuggestion(
    listings: ReturnType<typeof lamp>[],
    context: Record<string, string> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideRepricingFakes({ listings }),
        provideApiClientFake(),
        provideWidget({ options: {}, context }),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/areas/selling/market-prices',
      { 'demo:lamps': { low: 80, middle: 90, high: 100, count: 8 } },
    );
    TestBed.createComponent(PriceSuggestionWidget);
    return { fake: TestBed.inject(ListingRepositoryFake) };
  }
});
