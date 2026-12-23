import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ExpertsSeed,
  provideExpertsFakes,
} from '@marketplace/community/experts/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { questionTitle } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { ExpertAnswerWidget } from '../expert-answer-widget/expert-answer-widget';

const question = questionMother.build({
  id: 'demo:1',
  status: 'answered',
  answer: 'Yes, if you keep it dry.',
});

describe(ExpertAnswerWidget, () => {
  it('leads to all about it', async () => {
    mountExpertAnswer();

    const link = await screen.findByRole('link', { name: 'Ask your own' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/community/experts/ask-an-expert');
  });

  it('disappears when there is nothing to show', async () => {
    mountExpertAnswer({ seed: { questions: [] } });

    const words = await screen.findByText('No question has been answered yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpertAnswer({
      seed: { questions: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No question has been answered yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpertAnswer({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpertAnswer();

    expect(
      (await screen.findAllByText(questionTitle(question))).length,
    ).toBeGreaterThan(0);
  });

  function mountExpertAnswer({
    seed = { questions: [question] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExpertsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExpertsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(QuestionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpertAnswerWidget);
    return repository;
  }
});
