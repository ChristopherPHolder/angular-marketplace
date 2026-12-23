import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBillingRunsFakes } from '@marketplace/recurring/billing-runs/testing';
import { ScheduleABillingRunPage } from '../schedule-a-billing-run-page/schedule-a-billing-run-page';

describe(ScheduleABillingRunPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Day: '2026-04-02', 'Plans to bill': 'All' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
    );

    expect(await screen.findByText('The run is scheduled.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/billing-runs/schedule-a-billing-run' } },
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
    await fillInForm({ Day: '2026-04-02', 'Plans to bill': 'All' });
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
        provideBillingRunsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScheduleABillingRunPage);
    return api;
  }
});
