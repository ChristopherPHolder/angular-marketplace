import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import {
  QuestionsSeed,
  provideQuestionsFakes,
} from '@marketplace/listing/questions/testing';
import { QuestionsAndAnswersWidget } from '../questions-and-answers-widget/questions-and-answers-widget';

describe(QuestionsAndAnswersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountQuestionsAndAnswers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(questionMother.list(4).map((one) => one.text))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountQuestionsAndAnswers({ label: 'In a tab' });

    await screen.findAllByText(questionMother.list(1)[0].text);
    expect(
      screen.queryByRole('heading', { name: 'Questions and answers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountQuestionsAndAnswers({
      seed: { questions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has asked anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountQuestionsAndAnswers({ seed: { questions: [] } });

    const words = await screen.findByText('Nobody has asked anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountQuestionsAndAnswers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'carousel'])('says what matters as “%s”', async (design) => {
    mountQuestionsAndAnswers({ design });

    expect(
      (await screen.findAllByText(questionMother.list(1)[0].text)).length,
    ).toBeGreaterThan(0);
  });

  function mountQuestionsAndAnswers({
    seed = { questions: questionMother.list(4, { helpful: 3 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QuestionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuestionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuestionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(QuestionsAndAnswersWidget);
    return repository;
  }
});
