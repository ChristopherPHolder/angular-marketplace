import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCurrencyConversionFakes } from '@marketplace/treasury/currency-conversion/testing';
import { ConvertCurrencyPage } from '../convert-currency-page/convert-currency-page';

describe(ConvertCurrencyPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Sell amount': 5,
      'From currency': 'Euro',
      Into: 'Euro',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the conversion' }),
    );

    expect(
      await screen.findByText('The conversion is ordered.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/currency-conversion/convert-currency' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the conversion' }),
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
      'Sell amount': 5,
      'From currency': 'Euro',
      Into: 'Euro',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the conversion' }),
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
        provideCurrencyConversionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConvertCurrencyPage);
    return api;
  }
});
