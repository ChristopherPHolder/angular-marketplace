import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LandingSeed,
  provideLandingFakes,
} from '@marketplace/discovery/landing/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { MarketHighlightsWidget } from '../market-highlights-widget/market-highlights-widget';

describe(MarketHighlightsWidget, () => {
  it('counts what there is', async () => {
    mountMarketHighlights();
    const label = await screen.findByText('Listings');

    await expect
      .poll(() => label.closest('ds-stat')?.textContent)
      .toContain('3');
  });

  function mountMarketHighlights({
    seed = {
      listings: [
        ...listingMother.list(3, { status: 'live' }),
        listingMother.build({ id: 'demo:9', status: 'sold' }),
      ],
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: LandingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLandingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MarketHighlightsWidget);
  }
});
