import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCallsFakes } from '@marketplace/helpdesk/calls/testing';
import { ScheduleACallbackPage } from '../schedule-a-callback-page/schedule-a-callback-page';

describe(ScheduleACallbackPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Who to call': 'Harbour',
      'Number to dial': '+43 660 1234567',
      'Day of the call': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the callback' }),
    );

    expect(await screen.findByText('The callback is planned.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'helpdesk/calls/schedule-a-callback', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the callback' }),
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
      'Who to call': 'Harbour',
      'Number to dial': '+43 660 1234567',
      'Day of the call': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the callback' }),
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
        provideCallsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScheduleACallbackPage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
