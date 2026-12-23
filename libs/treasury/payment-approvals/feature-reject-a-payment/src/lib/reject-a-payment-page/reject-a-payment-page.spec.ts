import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePaymentApprovalsFakes } from '@marketplace/treasury/payment-approvals/testing';
import { RejectAPaymentPage } from '../reject-a-payment-page/reject-a-payment-page';

describe(RejectAPaymentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Payment reference': 'Harbour',
      'Why stop it?': 'Wrong amount',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reject' }),
    );

    expect(await screen.findByText('The payment is stopped.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/payment-approvals/reject-a-payment' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reject' }),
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
      'Payment reference': 'Harbour',
      'Why stop it?': 'Wrong amount',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reject' }),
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
        providePaymentApprovalsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RejectAPaymentPage);
    return api;
  }
});
