import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRequestsForProposalFakes } from '@marketplace/sourcing/requests-for-proposal/testing';
import { EvaluateAProposalPage } from '../evaluate-a-proposal-page/evaluate-a-proposal-page';

describe(EvaluateAProposalPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Bidder: 'Harbour', Quality: 5, Delivery: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit scores' }),
    );

    expect(
      await screen.findByText('Your scores count towards the ranking.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/requests-for-proposal/evaluate-a-proposal' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit scores' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Bidder: 'Harbour', Quality: 5, Delivery: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit scores' }),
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
        provideRequestsForProposalFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(EvaluateAProposalPage);
    return api;
  }
});
