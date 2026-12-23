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
import { provideServiceAccountsFakes } from '@marketplace/identity/service-accounts/testing';
import { RotateASecretPage } from '../rotate-a-secret-page/rotate-a-secret-page';

describe(RotateASecretPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Key' });
    await fillInForm({
      'Key name': 'Harbour',
      'Old secret valid for how many hours': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Hand-over' });
    await fillInForm({ 'Who gets the new secret': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Rotate it' }),
    );

    expect(
      await screen.findByText(
        'The new secret is active. The old one still works for a while.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'identity/service-accounts/rotate-a-secret',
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
    await screen.findByRole('heading', { name: 'Key' });
    await fillInForm({
      'Key name': 'Harbour',
      'Old secret valid for how many hours': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Hand-over' });
    await fillInForm({ 'Who gets the new secret': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Key' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Key' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Key' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Key' });
    await fillInForm({
      'Key name': 'Harbour',
      'Old secret valid for how many hours': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Hand-over' });
    await fillInForm({ 'Who gets the new secret': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Rotate it' }),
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
        provideServiceAccountsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RotateASecretPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
