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
import { provideEscalationsFakes } from '@marketplace/helpdesk/escalations/testing';
import { EscalateATicketPage } from '../escalate-a-ticket-page/escalate-a-ticket-page';

describe(EscalateATicketPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Ticket to escalate': 'Harbour', Reason: 'Legal' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Escalate' }),
    );

    expect(
      await screen.findByText('It is passed on. The owner is told.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'helpdesk/escalations/escalate-a-ticket',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Escalate' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Ticket to escalate': 'Harbour', Reason: 'Legal' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Escalate' }),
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
        provideEscalationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(EscalateATicketPage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
