import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLateReturnsFakes } from '@marketplace/rentals/late-returns/testing';
import { SendALateReminderPage } from '../send-a-late-reminder-page/send-a-late-reminder-page';

describe(SendALateReminderPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Rental with the late return': 'Harbour',
      'How to reach the renter': 'E-mail',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
    );

    expect(await screen.findByText('The reminder is out.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/late-returns/send-a-late-reminder' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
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
      'Rental with the late return': 'Harbour',
      'How to reach the renter': 'E-mail',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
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
        provideLateReturnsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SendALateReminderPage);
    return api;
  }
});
