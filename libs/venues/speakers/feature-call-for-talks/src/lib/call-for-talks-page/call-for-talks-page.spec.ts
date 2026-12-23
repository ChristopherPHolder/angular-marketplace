import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSpeakersFakes } from '@marketplace/venues/speakers/testing';
import { CallForTalksPage } from '../call-for-talks-page/call-for-talks-page';

describe(CallForTalksPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Propose it' }),
    );

    expect(
      await screen.findByText('It is with the programme team.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'venues/speakers/call-for-talks', about: 'demo:4' } },
    ]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Propose it' }),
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
        provideSpeakersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CallForTalksPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
