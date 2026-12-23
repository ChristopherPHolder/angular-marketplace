import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { AdsSeed, provideAdsFakes } from '@marketplace/blocks/ads/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { InterstitialWidget } from '../interstitial-widget/interstitial-widget';

describe(InterstitialWidget, () => {
  it('waits, and comes only once', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const storage = mountInterstitial();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByRole('dialog')).toBeNull();

    vi.advanceTimersByTime(8_000);

    const [campaign] = campaignMother.list(1);
    expect(
      await screen.findByRole('dialog', { name: campaign.name }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(storage.get('ads-seen')).toHaveProperty([campaign.id]);
  });

  it('stays away from who has just seen it', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const storage = mountInterstitial();
    storage.set('ads-seen', { [campaignMother.list(1)[0].id]: Date.now() });

    await TestBed.inject(ApplicationRef).whenStable();
    vi.advanceTimersByTime(8_000);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  function mountInterstitial({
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
        provideBrowserStorageFake(),
      ],
    });
    TestBed.createComponent(InterstitialWidget);
    return TestBed.inject(BrowserStorageFake);
  }
});
