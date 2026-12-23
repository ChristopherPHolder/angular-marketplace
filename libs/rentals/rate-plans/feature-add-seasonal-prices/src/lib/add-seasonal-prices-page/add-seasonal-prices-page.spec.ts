import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRatePlansFakes } from '@marketplace/rentals/rate-plans/testing';
import { AddSeasonalPricesPage } from '../add-seasonal-prices-page/add-seasonal-prices-page';

describe(AddSeasonalPricesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Name of the season': 'Harbour',
      'First day': '2026-04-02',
      'Last day': '2026-04-02',
      'Change in percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the season' }),
    );

    expect(
      await screen.findByText(
        'The season is noted. It counts for new bookings.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/rate-plans/add-seasonal-prices' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the season' }),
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
      'Name of the season': 'Harbour',
      'First day': '2026-04-02',
      'Last day': '2026-04-02',
      'Change in percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the season' }),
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
        provideRatePlansFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddSeasonalPricesPage);
    return api;
  }
});
