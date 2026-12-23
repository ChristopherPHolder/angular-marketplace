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
import { provideAgentsFakes } from '@marketplace/helpdesk/agents/testing';
import { InviteAnAgentPage } from '../invite-an-agent-page/invite-an-agent-page';

describe(InviteAnAgentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Full name': 'Harbour',
      'Work address': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the invitation' }),
    );

    expect(await screen.findByText('The invitation is sent.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'helpdesk/agents/invite-an-agent', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the invitation' }),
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
      'Full name': 'Harbour',
      'Work address': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the invitation' }),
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
        provideAgentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(InviteAnAgentPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
