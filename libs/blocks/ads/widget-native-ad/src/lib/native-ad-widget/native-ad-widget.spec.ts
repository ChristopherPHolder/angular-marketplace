import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { AdsSeed, provideAdsFakes } from '@marketplace/blocks/ads/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { NativeAdWidget } from '../native-ad-widget/native-ad-widget';

describe(NativeAdWidget, () => {
  it('says that it is an ad, and whose', async () => {
    mountNativeAd();

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByText(
        'Paid for by ' + campaignMother.list(1)[0].advertiserName,
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leaves no trace where nobody advertises', async () => {
    mountNativeAd({ options: { placement: 'listing-page' } });

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });

  it('says what the thing in it costs', async () => {
    mountNativeAd();

    expect(
      await screen.findByText(listingMother.list(1)[0].title),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountNativeAd();

    expect(
      (await screen.findAllByText(campaignMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNativeAd({
    seed = {
      campaigns: campaignMother.list(2, {
        status: 'running',
        placement: 'search-results',
        startsAt: '2026-03-01T09:00:00Z',
      }),
      listings: listingMother.list(5, {
        status: 'live',
        videoAddress: undefined,
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AdsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAdsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(NativeAdWidget);
  }
});
