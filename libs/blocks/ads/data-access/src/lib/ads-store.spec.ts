import { ResourceRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Campaign } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Ad, AdsStore } from './ads-store';

describe(AdsStore, () => {
  const [first, second] = campaignMother.list(2, {
    status: 'running',
    placement: 'home',
    startsAt: '2026-03-01T09:00:00Z',
  });

  it('shows what is running at that place, one after the other', async () => {
    const adAt = createStore([
      { ...first, status: 'paused' },
      second,
      { ...first, id: 'demo:9', placement: 'email' },
    ]);

    await expect.poll(() => adAt(1)?.campaign.name).toBe(second.name);
    await expect.poll(() => adAt(2)).toBeNull();
  });

  it('leaves out what is sold, and campaigns with nothing left', async () => {
    const [sold, live] = listingMother.list(2);
    const adAt = createStore(
      [
        { ...first, listingIds: [sold.id] },
        { ...second, listingIds: [sold.id, live.id] },
      ],
      [
        { ...sold, status: 'sold' },
        { ...live, status: 'live' },
      ],
    );

    await expect
      .poll(() => adAt(1)?.listings.map(({ id }) => id))
      .toEqual([live.id]);
    await expect.poll(() => adAt(2)).toBeNull();
  });

  it('finds the first one with a video', async () => {
    const [still, filmed] = listingMother.list(2, {
      status: 'live',
      videoAddress: undefined,
    });
    const adAt = createStore(
      [
        { ...first, listingIds: [still.id] },
        { ...second, listingIds: [filmed.id] },
      ],
      [still, { ...filmed, videoAddress: '/demo/tour.mp4' }],
    );

    await expect.poll(() => adAt(1, true)?.campaign.name).toBe(second.name);
  });

  /** @returns what is shown at a position */
  function createStore(
    campaigns: readonly Campaign[],
    listings = listingMother.list(5, { status: 'live' }),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCampaignRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    TestBed.inject(CampaignRepositoryFake).setCampaigns(campaigns);
    TestBed.inject(ListingRepositoryFake).setListings(listings);
    const store = TestBed.inject(AdsStore);
    const ads = new Map<string, ResourceRef<Ad | null | undefined>>();
    return (position: number, isFilmed = false) => {
      const key = `${position} ${isFilmed}`;
      const ad =
        ads.get(key) ??
        TestBed.runInInjectionContext(() =>
          store.ad({ placement: 'home', position, isFilmed }),
        );
      ads.set(key, ad);
      return ad.value();
    };
  }
});
