import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRateCardsFakes } from '@marketplace/shipping-desk/rate-cards/testing';
import { SimulateNewRatesPage } from '../simulate-new-rates-page/simulate-new-rates-page';

describe(SimulateNewRatesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Rate card name': 'Harbour',
      'Month of parcels': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
    );

    expect(
      await screen.findByText('This is what last month would have cost.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/rate-cards/simulate-new-rates' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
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
      'Rate card name': 'Harbour',
      'Month of parcels': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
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
        provideRateCardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SimulateNewRatesPage);
    return api;
  }
});
