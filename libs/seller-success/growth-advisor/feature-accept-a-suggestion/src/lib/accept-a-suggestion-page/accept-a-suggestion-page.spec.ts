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
import { provideGrowthAdvisorFakes } from '@marketplace/seller-success/growth-advisor/testing';
import { AcceptASuggestionPage } from '../accept-a-suggestion-page/accept-a-suggestion-page';

describe(AcceptASuggestionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Listing: 'Harbour', Suggestion: 'Lower price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
    );

    expect(
      await screen.findByText('Applied. We measure the effect.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'seller-success/growth-advisor/accept-a-suggestion',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Listing: 'Harbour', Suggestion: 'Lower price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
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
        provideGrowthAdvisorFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AcceptASuggestionPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
