import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SellingRules } from '@marketplace/core/configuration/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CheckoutPreviewWidget } from './checkout-preview-widget';

describe(CheckoutPreviewWidget, () => {
  it('goes through the steps of the draft without buying anything', async () => {
    openWidget({
      checkout: { steps: [{ name: 'All', asks: [{ name: 'fullName' }] }] },
    });

    await fillInForm({
      'Full name': 'Ada Field',
      'How do you want to pay?': 'Card',
      'I agree to the terms': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay now' }),
    );

    await screen.findByText('That would be an order. Nothing was sent.');
  });

  it('asks guests what it knows about the others', async () => {
    openWidget();
    await screen.findByRole('heading', { name: 'Address' });

    await userEvent.click(await screen.findByText('Without one'));

    await screen.findByLabelText(/^E-mail/);
  });

  it('sends guests away where nobody buys without an account', async () => {
    openWidget({ checkout: { guests: false } });

    await userEvent.click(await screen.findByText('Without one'));

    await screen.findByText('They have to sign in first');
  });

  function openWidget(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: { selling } })],
    });
    TestBed.createComponent(CheckoutPreviewWidget);
  }
});
