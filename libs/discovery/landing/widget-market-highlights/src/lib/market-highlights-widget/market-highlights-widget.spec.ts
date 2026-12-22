import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LandingSeed,
  provideLandingFakes,
} from '@marketplace/discovery/landing/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { MarketHighlightsOptions } from '../market-highlights-options';
import { MarketHighlightsSettings } from '../market-highlights-settings/market-highlights-settings';
import { MarketHighlightsWidget } from '../market-highlights-widget/market-highlights-widget';

describe(MarketHighlightsWidget, () => {
  it.each(['full', 'tile', 'comparison'])(
    'counts what there is as “%s”',
    async (design) => {
      mountMarketHighlights({ design });
      const label = await screen.findByText('Listings', { exact: false });

      await expect
        .poll(() => label.closest('ds-stat, li, div')?.textContent)
        .toContain('3');
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<MarketHighlightsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<MarketHighlightsOptions>) => void>();
    TestBed.createComponent(MarketHighlightsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
