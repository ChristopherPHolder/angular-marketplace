import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDeliverySchedulesFakes } from '@marketplace/recurring/delivery-schedules/testing';
import { ChangeASchedulePage } from '../change-a-schedule-page/change-a-schedule-page';

describe(ChangeASchedulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Subscription reference': 'Harbour', Every: 'Week' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the schedule' }),
    );

    expect(
      await screen.findByText('The next delivery follows the new plan.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/delivery-schedules/change-a-schedule' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the schedule' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Subscription reference': 'Harbour', Every: 'Week' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the schedule' }),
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
        provideDeliverySchedulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ChangeASchedulePage);
    return api;
  }
});
