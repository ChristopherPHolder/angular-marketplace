import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCommentaryFakes } from '@marketplace/reporting/commentary/testing';
import { AskAboutAFigurePage } from '../ask-about-a-figure-page/ask-about-a-figure-page';

describe(AskAboutAFigurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Report name': 'Harbour',
      Figure: 'Harbour',
      'What you want to know': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByText(
        'The owner of the figure is told of your question.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'reporting/commentary/ask-about-a-figure' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Report name': 'Harbour',
      Figure: 'Harbour',
      'What you want to know': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideCommentaryFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AskAboutAFigurePage);
    return api;
  }
});
