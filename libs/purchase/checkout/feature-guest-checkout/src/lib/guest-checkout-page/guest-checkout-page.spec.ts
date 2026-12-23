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
import { GuestCheckoutPage } from '../guest-checkout-page/guest-checkout-page';

describe(GuestCheckoutPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      'Full name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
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
      await screen.findByRole('button', { name: 'Pay as a guest' }),
    );

    expect(
      await screen.findByText(
        'Thank you. We sent the confirmation to your e-mail address.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'purchase/checkout/guest-checkout', about: 'demo:4' } },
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
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      'Full name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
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
      await screen.findByRole('button', { name: 'Change You' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change You' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'You' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      'Full name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Address' });
    await fillInForm({
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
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
      await screen.findByRole('button', { name: 'Pay as a guest' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks people to sign in where nobody buys without an account', async () => {
    openPage({ checkout: { guests: false } });

    await screen.findByText('Sign in to buy here');
    expect(screen.queryByRole('textbox')).toBeNull();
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
    TestBed.createComponent(GuestCheckoutPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
