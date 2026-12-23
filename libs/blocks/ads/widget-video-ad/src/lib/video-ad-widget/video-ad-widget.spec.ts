import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { AdsSeed, provideAdsFakes } from '@marketplace/blocks/ads/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { VideoAdWidget } from '../video-ad-widget/video-ad-widget';

describe(VideoAdWidget, () => {
  it('waits until somebody plays it', async () => {
    const [first, ...others] = listingMother.list(4, {
      status: 'live',
      videoAddress: undefined,
    });
    mountVideoAd({
      seed: {
        campaigns: campaignMother.list(1, {
          status: 'running',
          placement: 'home',
          startsAt: '2026-03-01T09:00:00Z',
        }),
        listings: [{ ...first, videoAddress: '/demo/tour.mp4' }, ...others],
      },
    });

    const [campaign] = campaignMother.list(1);
    expect(
      await screen.findByRole('button', { name: `Play: ${campaign.name}` }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ad')).toBeInstanceOf(HTMLElement);
  });

  it('is not there when no campaign has a video', async () => {
    mountVideoAd();

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });

  function mountVideoAd({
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
    TestBed.createComponent(VideoAdWidget);
  }
});
