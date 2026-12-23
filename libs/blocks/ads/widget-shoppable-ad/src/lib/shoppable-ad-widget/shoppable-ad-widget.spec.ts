import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AdsSeed, provideAdsFakes } from '@marketplace/blocks/ads/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ShoppableAdWidget } from '../shoppable-ad-widget/shoppable-ad-widget';

describe(ShoppableAdWidget, () => {
  it('says that it is an ad, and whose', async () => {
    mountShoppableAd();

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByText(
        'Paid for by ' + campaignMother.list(1)[0].advertiserName,
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leaves no trace where nobody advertises', async () => {
    mountShoppableAd({ options: { placement: 'listing-page' } });

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });

  it('puts something in the bag', async () => {
    mountShoppableAd();

    const [listing] = listingMother.list(1);
    await userEvent.click(
      await screen.findByRole('button', {
        name: `Add ${listing.title} to the bag`,
      }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([{ name: 'bag.add', params: { listingId: listing.id } }]);
  });

  it('says what matters', async () => {
    mountShoppableAd();

    expect(
      (await screen.findAllByText(campaignMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountShoppableAd({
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
        provideActionsFake(),
      ],
    });
    TestBed.createComponent(ShoppableAdWidget);
  }
});
