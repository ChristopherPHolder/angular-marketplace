import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupportAccessSeed,
  provideSupportAccessFakes,
} from '@marketplace/operations/support-access/testing';
import { SupportAccessBannerWidget } from '../support-access-banner-widget/support-access-banner-widget';

describe(SupportAccessBannerWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountSupportAccessBanner();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Somebody from support can see your account while they help you.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountSupportAccessBanner();

    const link = await screen.findByRole('link', {
      name: 'What support can see',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/operations/support-access');
  });

  it('says what matters', async () => {
    mountSupportAccessBanner();

    expect(
      (
        await screen.findAllByText(
          'Somebody from support can see your account while they help you.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountSupportAccessBanner({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SupportAccessSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupportAccessFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SupportAccessBannerWidget);
  }
});
