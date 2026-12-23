import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideVisitPaymentsFakes } from '@marketplace/field-service/visit-payments/testing';
import { TakePaymentOnSitePage } from '../take-payment-on-site-page/take-payment-on-site-page';

describe(TakePaymentOnSitePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Invoice to settle': 'Harbour',
      'Amount received': 5,
      'Method used': 'Card',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take the payment' }),
    );

    expect(await screen.findByText('The payment is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/visit-payments/take-payment-on-site' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take the payment' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Invoice to settle': 'Harbour',
      'Amount received': 5,
      'Method used': 'Card',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take the payment' }),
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
        provideVisitPaymentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TakePaymentOnSitePage);
    return api;
  }
});
