import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCommodityCodesFakes } from '@marketplace/cross-border/commodity-codes/testing';
import { ReviewASuggestionPage } from '../review-a-suggestion-page/review-a-suggestion-page';

describe(ReviewASuggestionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Item number': 'Harbour', Verdict: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the answer' }),
    );

    expect(
      await screen.findByText('The suggestion is dealt with.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'cross-border/commodity-codes/review-a-suggestion' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the answer' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Item number': 'Harbour', Verdict: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the answer' }),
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
        provideCommodityCodesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReviewASuggestionPage);
    return api;
  }
});
