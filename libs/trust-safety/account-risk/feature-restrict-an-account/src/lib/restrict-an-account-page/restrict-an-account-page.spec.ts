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
import { provideAccountRiskFakes } from '@marketplace/trust-safety/account-risk/testing';
import { RestrictAnAccountPage } from '../restrict-an-account-page/restrict-an-account-page';

describe(RestrictAnAccountPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Account' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      Restriction: 'No new listings',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Why and how long' });
    await fillInForm({ Reason: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Restrict it' }),
    );

    expect(
      await screen.findByText(
        'The restriction is active and the owner is told why.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'trust-safety/account-risk/restrict-an-account',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Account' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      Restriction: 'No new listings',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Why and how long' });
    await fillInForm({ Reason: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Account' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Account' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Account' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Account' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      Restriction: 'No new listings',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Why and how long' });
    await fillInForm({ Reason: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Restrict it' }),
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
        provideAccountRiskFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RestrictAnAccountPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
