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
import { provideHomeFakes } from '@marketplace/organization/home/testing';
import { MergeTwoAccountsPage } from '../merge-two-accounts-page/merge-two-accounts-page';

describe(MergeTwoAccountsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Account to keep': 'Harbour',
      'Account to close': 'Harbour',
      'Why?': 'Close to the water, if possible',
      'I understand it cannot be undone': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to merge' }),
    );

    expect(
      await screen.findByText('We check both accounts before merging them.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'organization/home/merge-two-accounts', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to merge' }),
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
      'Account to keep': 'Harbour',
      'Account to close': 'Harbour',
      'Why?': 'Close to the water, if possible',
      'I understand it cannot be undone': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to merge' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MergeTwoAccountsPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
