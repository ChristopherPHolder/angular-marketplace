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
import { provideMembersFakes } from '@marketplace/organization/members/testing';
import { InviteAMemberPage } from '../invite-a-member-page/invite-a-member-page';

describe(InviteAMemberPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      'Full name': 'Harbour',
      Role: 'Requester',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the invitation' }),
    );

    expect(
      await screen.findByText('Invited. The link works for seven days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'organization/members/invite-a-member', about: 'demo:4' },
      },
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
      'E-mail': 'ada@harbour.example',
      'Full name': 'Harbour',
      Role: 'Requester',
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
        provideMembersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(InviteAMemberPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
