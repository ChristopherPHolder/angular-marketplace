import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { AdsSeed, provideAdsFakes } from '@marketplace/blocks/ads/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { DisplayAdWidget } from '../display-ad-widget/display-ad-widget';

describe(DisplayAdWidget, () => {
  it('says that it is an ad, and whose', async () => {
    mountDisplayAd();

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByText(
        'Paid for by ' + campaignMother.list(1)[0].advertiserName,
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leaves no trace where nobody advertises', async () => {
    mountDisplayAd({ options: { placement: 'listing-page' } });

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });

  it('shows the second campaign where the first one is already', async () => {
    mountDisplayAd({ options: { position: 2 } });

    expect(
      await screen.findByText(campaignMother.list(2)[1].name),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountDisplayAd();

    expect(
      (await screen.findAllByText(campaignMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountDisplayAd({
    seed = {
      campaigns: campaignMother.list(2, {
        status: 'running',
        placement: 'home',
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
    TestBed.createComponent(DisplayAdWidget);
  }
});
