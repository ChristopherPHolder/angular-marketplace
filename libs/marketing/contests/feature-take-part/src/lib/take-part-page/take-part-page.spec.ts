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
import { provideContestsFakes } from '@marketplace/marketing/contests/testing';
import { TakePartPage } from '../take-part-page/take-part-page';

describe(TakePartPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Your name': 'Harbour',
      'Your email': 'ada@harbour.example',
      'I have read the rules': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take part' }),
    );

    expect(
      await screen.findByText('You are in. We write to you if you win.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'marketing/contests/take-part', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take part' }),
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
      'Your name': 'Harbour',
      'Your email': 'ada@harbour.example',
      'I have read the rules': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take part' }),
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
        provideContestsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TakePartPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
