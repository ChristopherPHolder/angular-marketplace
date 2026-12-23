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
import { provideKnowledgeFakes } from '@marketplace/helpdesk/knowledge/testing';
import { FlagAnOutdatedArticlePage } from '../flag-an-outdated-article-page/flag-an-outdated-article-page';

describe(FlagAnOutdatedArticlePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Title of the article': 'Harbour',
      'What is wrong?': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Flag it' }),
    );

    expect(
      await screen.findByText('Thank you. An editor will look.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'helpdesk/knowledge/flag-an-outdated-article',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Flag it' }),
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
      'Title of the article': 'Harbour',
      'What is wrong?': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Flag it' }),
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
        provideKnowledgeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(FlagAnOutdatedArticlePage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
