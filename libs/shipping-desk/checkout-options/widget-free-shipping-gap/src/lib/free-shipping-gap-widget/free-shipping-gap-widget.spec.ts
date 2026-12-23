import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CheckoutOptionsSeed,
  provideCheckoutOptionsFakes,
} from '@marketplace/shipping-desk/checkout-options/testing';
import { FreeShippingGapWidget } from '../free-shipping-gap-widget/free-shipping-gap-widget';

describe(FreeShippingGapWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountFreeShippingGap();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Check where the line for free delivery lies.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountFreeShippingGap();

    const link = await screen.findByRole('link', { name: 'Review options' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/shipping-desk/checkout-options');
  });

  it('says what matters', async () => {
    mountFreeShippingGap();

    expect(
      (
        await screen.findAllByText(
          'Check where the line for free delivery lies.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountFreeShippingGap({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CheckoutOptionsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCheckoutOptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FreeShippingGapWidget);
  }
});
