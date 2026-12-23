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
import { AdjustASchedulePage } from '../adjust-a-schedule-page/adjust-a-schedule-page';

describe(AdjustASchedulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Subscription reference': 'Harbour',
      'Amount still to recognise': 5,
      'Over months': 5,
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the adjustment' }),
    );

    expect(
      await screen.findByText('Adjusted. The entries are updated.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/revenue-schedules/adjust-a-schedule' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the adjustment' }),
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
      'Subscription reference': 'Harbour',
      'Amount still to recognise': 5,
      'Over months': 5,
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the adjustment' }),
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
    TestBed.createComponent(AdjustASchedulePage);
    return api;
  }
});
