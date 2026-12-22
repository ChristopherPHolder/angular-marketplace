import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import {
  QuestionsSeed,
  provideQuestionsFakes,
} from '@marketplace/listing/questions/testing';
import { QuestionsAndAnswersOptions } from '../questions-and-answers-options';
import { QuestionsAndAnswersSettings } from '../questions-and-answers-settings/questions-and-answers-settings';
import { QuestionsAndAnswersWidget } from '../questions-and-answers-widget/questions-and-answers-widget';

describe(QuestionsAndAnswersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountQuestionsAndAnswers({ options: { count: 2 } });

    await screen.findAllByText(questionMother.list(1)[0].text);
    expect(screen.queryByText(questionMother.list(3)[2].text)).toBeNull();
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

  it.each(['full', 'compact', 'rows', 'carousel', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountQuestionsAndAnswers({ design });

      expect(
        (await screen.findAllByText(questionMother.list(1)[0].text)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuestionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(QuestionsAndAnswersWidget);
    return repository;
  }

  function mountSettings(options: Partial<QuestionsAndAnswersOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<QuestionsAndAnswersOptions>) => void>();
    TestBed.createComponent(QuestionsAndAnswersSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
