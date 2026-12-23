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
import { ChangeMemberAccessPage } from '../change-member-access-page/change-member-access-page';

describe(ChangeMemberAccessPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Member e-mail': 'ada@harbour.example',
      'New role': 'Requester',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save access' }),
    );

    expect(
      await screen.findByText(
        'Access changed. It applies the next time they sign in.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'organization/members/change-member-access',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save access' }),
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
      'Member e-mail': 'ada@harbour.example',
      'New role': 'Requester',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save access' }),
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
    TestBed.createComponent(ChangeMemberAccessPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
