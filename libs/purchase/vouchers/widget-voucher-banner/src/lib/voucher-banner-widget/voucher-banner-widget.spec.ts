import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VouchersSeed,
  provideVouchersFakes,
} from '@marketplace/purchase/vouchers/testing';
import { VoucherBannerWidget } from '../voucher-banner-widget/voucher-banner-widget';

describe(VoucherBannerWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountVoucherBanner();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Use the code HELLO10 at the checkout.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountVoucherBanner();

    const link = await screen.findByRole('link', { name: 'All codes' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/purchase/vouchers');
  });

  it('says what matters', async () => {
    mountVoucherBanner();

    expect(
      (
        await screen.findAllByText('Use the code HELLO10 at the checkout.', {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountVoucherBanner({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: VouchersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVouchersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(VoucherBannerWidget);
  }
});
