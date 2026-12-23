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
import { provideErpFakes } from '@marketplace/integrations/erp/testing';
import { MapAccountsForPostingPage } from '../map-accounts-for-posting-page/map-accounts-for-posting-page';

describe(MapAccountsForPostingPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Revenue account': 'Harbour',
      'Tax account': 'Harbour',
      'Fee account': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the accounts' }),
    );

    expect(
      await screen.findByText('The accounts are used for new postings.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'integrations/erp/map-accounts-for-posting',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the accounts' }),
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
      'Revenue account': 'Harbour',
      'Tax account': 'Harbour',
      'Fee account': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the accounts' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideErpFakes(), provideApiClientFake(), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MapAccountsForPostingPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
