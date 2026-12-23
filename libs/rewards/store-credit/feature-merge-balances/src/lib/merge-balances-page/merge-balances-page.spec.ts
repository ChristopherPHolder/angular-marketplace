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
import { provideStoreCreditFakes } from '@marketplace/rewards/store-credit/testing';
import { MergeBalancesPage } from '../merge-balances-page/merge-balances-page';

describe(MergeBalancesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Keep this account': 'Harbour',
      'Move from this account': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
    );

    expect(
      await screen.findByText('The balances are on one account.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'rewards/store-credit/merge-balances', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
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
      'Keep this account': 'Harbour',
      'Move from this account': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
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
        provideStoreCreditFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MergeBalancesPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
