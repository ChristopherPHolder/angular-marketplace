import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAudienceFakes } from '@marketplace/live/audience/testing';
import { AudienceVotePage } from '../audience-vote-page/audience-vote-page';

describe(AudienceVotePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'What should come next?': 'A closer look' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send my vote' }),
    );

    expect(
      await screen.findByText(
        'Your vote counts. The host shows the result soon.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'live/audience/audience-vote' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send my vote' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'What should come next?': 'A closer look' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send my vote' }),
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
        provideAudienceFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AudienceVotePage);
    return api;
  }
});
