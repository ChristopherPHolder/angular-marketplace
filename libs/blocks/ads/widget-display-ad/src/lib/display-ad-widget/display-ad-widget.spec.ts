import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideAdsFakes } from '@marketplace/blocks/ads/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { DisplayAdWidget } from '../display-ad-widget/display-ad-widget';

const BOOKED = {
  advertiser: 'Old Marina',
  title: 'A berth for the winter',
  text: '',
  picture: '',
  address: 'https://marina.invalid/winter',
};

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

  it('offers a space that nobody has booked', async () => {
    mountDisplayAd({
      options: { placement: 'listing-page', offerTitle: 'Your brand here' },
    });

    expect(
      (
        await screen.findByRole('link', { name: 'Your brand here' })
      ).getAttribute('href'),
    ).toMatch(/company-site\/contact$/);
  });

  it('shows what the market sold itself before any campaign', async () => {
    mountDisplayAd({ options: { booked: [BOOKED] } });

    expect(
      (
        await screen.findByRole('link', { name: 'A berth for the winter' })
      ).getAttribute('href'),
    ).toBe('https://marina.invalid/winter');
    expect(screen.queryByText(campaignMother.list(1)[0].name)).toBeNull();
  });

  it('leads nowhere but to a safe address', async () => {
    mountDisplayAd({
      options: { booked: [{ ...BOOKED, address: 'javascript:alert(1)' }] },
    });

    expect(
      await screen.findByText(campaignMother.list(1)[0].name),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(BOOKED.title)).toBeNull();
  });

  function mountDisplayAd(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAdsFakes({
          campaigns: campaignMother.list(2, {
            status: 'running',
            placement: 'home',
            startsAt: '2026-03-01T09:00:00Z',
          }),
          listings: listingMother.list(5, {
            status: 'live',
            videoAddress: undefined,
          }),
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(DisplayAdWidget);
  }
});
