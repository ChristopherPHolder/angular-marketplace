import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePaymentTermsFakes } from '@marketplace/organization/payment-terms/testing';
import { RequestPaymentTermsPage } from '../request-payment-terms-page/request-payment-terms-page';

describe(RequestPaymentTermsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Days to pay': '14', 'Credit limit wanted': 1000 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for terms' }),
    );

    expect(
      await screen.findByText('Your request is with our credit team.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'organization/payment-terms/request-payment-terms' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for terms' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Days to pay': '14', 'Credit limit wanted': 1000 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for terms' }),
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
        providePaymentTermsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RequestPaymentTermsPage);
    return api;
  }
});
