import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCashForecastFakes } from '@marketplace/treasury/cash-forecast/testing';
import { AddAnExpectedPaymentPage } from '../add-an-expected-payment-page/add-an-expected-payment-page';

describe(AddAnExpectedPaymentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Payer or payee': 'Harbour',
      'Due date': '2026-04-02',
      'Amount expected': 5,
      Direction: 'Coming in',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText('It is part of the forecast.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/cash-forecast/add-an-expected-payment' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
      'Payer or payee': 'Harbour',
      'Due date': '2026-04-02',
      'Amount expected': 5,
      Direction: 'Coming in',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
        provideCashForecastFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddAnExpectedPaymentPage);
    return api;
  }
});
