import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ReferralsSeed,
  provideReferralsFakes,
} from '@marketplace/account/referrals/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ReferralBannerWidget } from '../referral-banner-widget/referral-banner-widget';

describe(ReferralBannerWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountReferralBanner();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'You both get credit once their first order arrives.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountReferralBanner();

    const link = await screen.findByRole('link', { name: 'Invite somebody' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/account/referrals');
  });

  it('says what matters', async () => {
    mountReferralBanner();

    expect(
      (
        await screen.findAllByText(
          'You both get credit once their first order arrives.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountReferralBanner({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ReferralsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReferralsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ReferralBannerWidget);
  }
});
