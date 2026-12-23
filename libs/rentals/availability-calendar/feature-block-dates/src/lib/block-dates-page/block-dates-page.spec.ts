import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAvailabilityCalendarFakes } from '@marketplace/rentals/availability-calendar/testing';
import { BlockDatesPage } from '../block-dates-page/block-dates-page';

describe(BlockDatesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Which asset?': 'Harbour',
      From: '2026-04-02',
      Until: '2026-04-02',
      Reason: 'Repair',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Block these days' }),
    );

    expect(await screen.findByText('The days are blocked.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/availability-calendar/block-dates' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Block these days' }),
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
      'Which asset?': 'Harbour',
      From: '2026-04-02',
      Until: '2026-04-02',
      Reason: 'Repair',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Block these days' }),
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
        provideAvailabilityCalendarFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BlockDatesPage);
    return api;
  }
});
