import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePriceChangesFakes } from '@marketplace/contract-pricing/price-changes/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ScheduleAPriceChangePage } from '../schedule-a-price-change-page/schedule-a-price-change-page';

describe(ScheduleAPriceChangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Price list': 'Harbour',
      'Change in percent': 5,
      'Effective on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
    );

    expect(
      await screen.findByText('Scheduled. Approval comes first.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/price-changes/schedule-a-price-change',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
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
      'Price list': 'Harbour',
      'Change in percent': 5,
      'Effective on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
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
        providePriceChangesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScheduleAPriceChangePage);
    return api;
  }
});
