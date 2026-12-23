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
import { provideInstallationJobsFakes } from '@marketplace/field-service/installation-jobs/testing';
import { SignOffAnInstallationPage } from '../sign-off-an-installation-page/sign-off-an-installation-page';

describe(SignOffAnInstallationPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Job number': 'Harbour',
      'Name of the customer': 'Harbour',
      'Works as agreed': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
    );

    expect(await screen.findByText('The job is signed off.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'field-service/installation-jobs/sign-off-an-installation',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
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
      'Job number': 'Harbour',
      'Name of the customer': 'Harbour',
      'Works as agreed': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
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
        provideInstallationJobsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SignOffAnInstallationPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
