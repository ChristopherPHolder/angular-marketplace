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
import { SkipADeliveryPage } from '../skip-a-delivery-page/skip-a-delivery-page';

describe(SkipADeliveryPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Subscription reference': 'Harbour',
      'Delivery date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
    );

    expect(
      await screen.findByText('Skipped. You will not be charged for it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/delivery-schedules/skip-a-delivery' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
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
      'Delivery date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip it' }),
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
    TestBed.createComponent(SkipADeliveryPage);
    return api;
  }
});
