import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/treasury/home/testing';
import { OpenABankAccountPage } from '../open-a-bank-account-page/open-a-bank-account-page';

describe(OpenABankAccountPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Purpose of the account': 'Harbour',
      Currency: 'Euro',
      'Who may sign': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the account' }),
    );

    expect(
      await screen.findByText('The request is with finance.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/home/open-a-bank-account' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the account' }),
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
      'Purpose of the account': 'Harbour',
      Currency: 'Euro',
      'Who may sign': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the account' }),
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
    TestBed.createComponent(OpenABankAccountPage);
    return api;
  }
});
