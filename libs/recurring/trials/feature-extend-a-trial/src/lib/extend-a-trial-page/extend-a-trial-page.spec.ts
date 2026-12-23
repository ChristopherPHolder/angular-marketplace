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
import { provideTrialsFakes } from '@marketplace/recurring/trials/testing';
import { ExtendATrialPage } from '../extend-a-trial-page/extend-a-trial-page';

describe(ExtendATrialPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Person’s e-mail': 'ada@harbour.example',
      'Extra days': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Extend it' }),
    );

    expect(
      await screen.findByText('Extended. They get a message.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/trials/extend-a-trial', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Extend it' }),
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
      'Person’s e-mail': 'ada@harbour.example',
      'Extra days': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Extend it' }),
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
        provideTrialsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ExtendATrialPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
