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
import { provideTiersProgramFakes } from '@marketplace/rewards/tiers-program/testing';
import { GrantALevelPage } from '../grant-a-level-page/grant-a-level-page';

describe(GrantALevelPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Member e-mail': 'Harbour',
      Level: 'Harbour',
      Until: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
    );

    expect(
      await screen.findByText('The member has the level now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'rewards/tiers-program/grant-a-level', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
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
      'Member e-mail': 'Harbour',
      Level: 'Harbour',
      Until: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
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
        provideTiersProgramFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GrantALevelPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
