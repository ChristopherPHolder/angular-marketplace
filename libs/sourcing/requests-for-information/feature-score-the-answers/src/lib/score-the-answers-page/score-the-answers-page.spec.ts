import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRequestsForInformationFakes } from '@marketplace/sourcing/requests-for-information/testing';
import { ScoreTheAnswersPage } from '../score-the-answers-page/score-the-answers-page';

describe(ScoreTheAnswersPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Supplier: 'Harbour', Capability: 5, Experience: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
    );

    expect(await screen.findByText('Your score is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/requests-for-information/score-the-answers' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Supplier: 'Harbour', Capability: 5, Experience: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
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
        provideRequestsForInformationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScoreTheAnswersPage);
    return api;
  }
});
