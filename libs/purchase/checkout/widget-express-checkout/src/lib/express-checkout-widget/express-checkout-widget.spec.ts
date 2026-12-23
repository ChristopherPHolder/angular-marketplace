import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PageState } from '@marketplace/core/page-state/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CHOSEN_QUANTITY,
  CHOSEN_VARIANT,
} from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  CheckoutSeed,
  provideCheckoutFakes,
} from '@marketplace/purchase/checkout/testing';
import { ExpressCheckoutWidget } from '../express-checkout-widget/express-checkout-widget';

describe(ExpressCheckoutWidget, () => {
  it('does it, and says so', async () => {
    mountExpressCheckout();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Buy it now' }),
    );

    expect(
      await screen.findByRole('button', { name: 'Buy it now' }),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'checkout.start', params: {} },
    ]);
  });

  it('takes along what the page is about', async () => {
    const attributes = { variants: ['Size=M | 3', 'Size=L | 2'] };
    mountExpressCheckout({
      context: { listingId: 'demo:4' },
      seed: { listings: [listingMother.build({ id: 'demo:4', attributes })] },
    });
    const page = TestBed.inject(PageState);
    page.set(CHOSEN_VARIANT, { Size: 'L' });
    page.set(CHOSEN_QUANTITY, 2);
    await TestBed.inject(ApplicationRef).whenStable();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Buy it now' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([
        {
          name: 'bag.add',
          params: { listingId: 'demo:4', quantity: '2', variant: 'l' },
        },
        { name: 'checkout.start', params: {} },
      ]);
  });

  it('says what matters', async () => {
    mountExpressCheckout();

    expect(
      (await screen.findAllByRole('button', { name: 'Buy it now' })).length,
    ).toBeGreaterThan(0);
  });

  function mountExpressCheckout({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CheckoutSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCheckoutFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideActionsFake(),
      ],
    });
    TestBed.createComponent(ExpressCheckoutWidget);
  }
});
