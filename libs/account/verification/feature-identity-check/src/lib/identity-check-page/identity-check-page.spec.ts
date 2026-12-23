import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideVerificationFakes } from '@marketplace/account/verification/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { IdentityCheckPage } from '../identity-check-page/identity-check-page';

describe(IdentityCheckPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'Day of birth': '2026-04-02',
      'Kind of paper': 'Identity card',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The pictures' });
    await fillInForm({ 'Link to the front': 'https://harbour.example/file' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for checking' }),
    );

    expect(
      await screen.findByText('Thank you. We look at it within a day.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'account/verification/identity-check', about: 'demo:4' },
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
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'Day of birth': '2026-04-02',
      'Kind of paper': 'Identity card',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The pictures' });
    await fillInForm({ 'Link to the front': 'https://harbour.example/file' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change You' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change You' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'You' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'Day of birth': '2026-04-02',
      'Kind of paper': 'Identity card',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The pictures' });
    await fillInForm({ 'Link to the front': 'https://harbour.example/file' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for checking' }),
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
        provideVerificationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(IdentityCheckPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
