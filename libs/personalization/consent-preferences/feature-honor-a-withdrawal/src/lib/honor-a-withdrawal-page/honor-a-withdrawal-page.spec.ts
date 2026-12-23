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
import { provideConsentPreferencesFakes } from '@marketplace/personalization/consent-preferences/testing';
import { HonorAWithdrawalPage } from '../honor-a-withdrawal-page/honor-a-withdrawal-page';

describe(HonorAWithdrawalPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Person' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      Withdraws: ['Personal suggestions'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Extra' });
    await fillInForm({ 'Received on': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop the use' }),
    );

    expect(
      await screen.findByText(
        'We stop using their data for this and confirm it to them.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'personalization/consent-preferences/honor-a-withdrawal',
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
    await screen.findByRole('heading', { name: 'Person' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      Withdraws: ['Personal suggestions'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Extra' });
    await fillInForm({ 'Received on': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Person' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Person' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Person' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Person' });
    await fillInForm({
      'E-mail': 'ada@harbour.example',
      Withdraws: ['Personal suggestions'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Extra' });
    await fillInForm({ 'Received on': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop the use' }),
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
        provideConsentPreferencesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HonorAWithdrawalPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
