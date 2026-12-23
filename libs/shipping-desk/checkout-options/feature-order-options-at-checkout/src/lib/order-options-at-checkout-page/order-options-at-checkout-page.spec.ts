import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCheckoutOptionsFakes } from '@marketplace/shipping-desk/checkout-options/testing';
import { OrderOptionsAtCheckoutPage } from '../order-options-at-checkout-page/order-options-at-checkout-page';

describe(OrderOptionsAtCheckoutPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'First choice': 'Cheapest' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the order' }),
    );

    expect(await screen.findByText('Buyers see the new order.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'shipping-desk/checkout-options/order-options-at-checkout',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the order' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'First choice': 'Cheapest' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the order' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutOptionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(OrderOptionsAtCheckoutPage);
    return api;
  }
});
