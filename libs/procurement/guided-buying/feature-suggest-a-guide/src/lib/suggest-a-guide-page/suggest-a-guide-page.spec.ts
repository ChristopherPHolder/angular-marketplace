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
import { provideGuidedBuyingFakes } from '@marketplace/procurement/guided-buying/testing';
import { SuggestAGuidePage } from '../suggest-a-guide-page/suggest-a-guide-page';

describe(SuggestAGuidePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Topic: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Suggest it' }),
    );

    expect(
      await screen.findByText('Thank you. A buyer will look at your idea.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'procurement/guided-buying/suggest-a-guide',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Suggest it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Topic: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Suggest it' }),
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
        provideGuidedBuyingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SuggestAGuidePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
