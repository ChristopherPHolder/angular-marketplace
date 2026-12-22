import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VouchersSeed,
  provideVouchersFakes,
} from '@marketplace/purchase/vouchers/testing';
import { VoucherBannerOptions } from '../voucher-banner-options';
import { VoucherBannerSettings } from '../voucher-banner-settings/voucher-banner-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<VoucherBannerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VoucherBannerOptions>) => void>();
    TestBed.createComponent(VoucherBannerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
