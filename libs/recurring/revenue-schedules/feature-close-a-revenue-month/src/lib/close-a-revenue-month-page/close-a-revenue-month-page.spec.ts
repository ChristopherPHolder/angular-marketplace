import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRevenueSchedulesFakes } from '@marketplace/recurring/revenue-schedules/testing';
import { CloseARevenueMonthPage } from '../close-a-revenue-month-page/close-a-revenue-month-page';

describe(CloseARevenueMonthPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Any day in the month': '2026-04-02',
      'All entries checked': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close the month' }),
    );

    expect(
      await screen.findByText('The month is closed. Entries are locked.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/revenue-schedules/close-a-revenue-month' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Close the month' }),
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
      'Any day in the month': '2026-04-02',
      'All entries checked': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close the month' }),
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
        provideRevenueSchedulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CloseARevenueMonthPage);
    return api;
  }
});
