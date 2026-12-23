import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SellingRules } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCheckoutFakes } from '@marketplace/purchase/checkout/testing';
import { CheckoutPage } from '../checkout-page/checkout-page';

describe(CheckoutPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Full name': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Delivery' });
    await fillInForm({ 'How should it come?': 'Parcel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Payment' });
    await fillInForm({
      'How do you want to pay?': 'Card',
      'I agree to the terms': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay now' }),
    );

    expect(
      await screen.findByText(
        'Thank you. Your order is in, and the seller knows.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'purchase/checkout/checkout', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Full name': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Delivery' });
    await fillInForm({ 'How should it come?': 'Parcel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Payment' });
    await fillInForm({
      'How do you want to pay?': 'Card',
      'I agree to the terms': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Address' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Address' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Address' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Full name': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Delivery' });
    await fillInForm({ 'How should it come?': 'Parcel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Payment' });
    await fillInForm({
      'How do you want to pay?': 'Card',
      'I agree to the terms': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay now' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks what the market wants to know, in its order', async () => {
    openPage({
      checkout: {
        steps: [
          { name: 'Pay', asks: [{ name: 'wantPay' }] },
          { name: 'Who are you?', asks: [{ name: 'taxNumber' }] },
        ],
        payments: ['Bank transfer', 'Wallet'],
      },
    });

    await screen.findByRole('heading', { name: 'Pay' });
    expect(screen.queryByText('Card')).toBeNull();
    await fillInForm({ 'How do you want to pay?': 'Wallet' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await screen.findByRole('heading', { name: 'Who are you?' });
    await screen.findByLabelText(/^Tax number/);
    await screen.findByLabelText(/^Full name/);
  });

  function openPage(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutFakes(),
        provideMarket({ market: 'wheels', selling }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CheckoutPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
