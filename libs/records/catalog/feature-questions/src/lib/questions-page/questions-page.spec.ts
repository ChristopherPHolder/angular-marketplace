import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { questionTitle } from '@marketplace/entities/question/model';
import {
  questionMother,
  provideQuestionRepositoryFake,
  QuestionRepositoryFake,
} from '@marketplace/entities/question/testing';
import { QuestionsPage } from './questions-page';

describe(QuestionsPage, () => {
  it('shows what there is', async () => {
    const one = questionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideQuestionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(QuestionRepositoryFake).setQuestions([one]);
    TestBed.createComponent(QuestionsPage);

    expect(
      (await screen.findAllByText(questionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
