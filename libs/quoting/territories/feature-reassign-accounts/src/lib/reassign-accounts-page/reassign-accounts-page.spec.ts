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
import { provideTerritoriesFakes } from '@marketplace/quoting/territories/testing';
import { ReassignAccountsPage } from '../reassign-accounts-page/reassign-accounts-page';

describe(ReassignAccountsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      From: 'Harbour',
      To: 'Harbour',
      'Accounts, one per line': 'Close to the water, if possible',
      'From which day?': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the accounts' }),
    );

    expect(
      await screen.findByText('Moved. New owners are told.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'quoting/territories/reassign-accounts',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the accounts' }),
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
      From: 'Harbour',
      To: 'Harbour',
      'Accounts, one per line': 'Close to the water, if possible',
      'From which day?': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move the accounts' }),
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
        provideTerritoriesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReassignAccountsPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
