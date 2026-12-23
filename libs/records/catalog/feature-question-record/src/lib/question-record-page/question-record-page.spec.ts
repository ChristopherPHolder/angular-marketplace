import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { questionTitle } from '@marketplace/entities/question/model';
import {
  questionMother,
  provideQuestionRepositoryFake,
  QuestionRepositoryFake,
} from '@marketplace/entities/question/testing';
import { QuestionRecordPage } from './question-record-page';

describe(QuestionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = questionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideQuestionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(QuestionRepositoryFake).setQuestions([one]);
    TestBed.createComponent(QuestionRecordPage);

    expect(
      (await screen.findAllByText(questionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
