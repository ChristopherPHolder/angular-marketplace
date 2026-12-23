import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideNegotiationFakes } from '@marketplace/documents/negotiation/testing';
import { SuggestAChangePage } from '../suggest-a-change-page/suggest-a-change-page';

describe(SuggestAChangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Which part?': 'Harbour',
      'Your wording': 'Close to the water, if possible',
      'Why?': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Suggest it' }),
    );

    expect(
      await screen.findByText(
        'Your suggestion is sent. The other side sees it next to the old words.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'documents/negotiation/suggest-a-change' } },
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
    await fillInForm({
      'Which part?': 'Harbour',
      'Your wording': 'Close to the water, if possible',
      'Why?': 'Close to the water, if possible',
    });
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
        provideNegotiationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SuggestAChangePage);
    return api;
  }
});
