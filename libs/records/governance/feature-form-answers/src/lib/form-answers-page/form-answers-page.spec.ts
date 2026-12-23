import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { formAnswerTitle } from '@marketplace/entities/form-answer/model';
import {
  formAnswerMother,
  provideFormAnswerRepositoryFake,
  FormAnswerRepositoryFake,
} from '@marketplace/entities/form-answer/testing';
import { FormAnswersPage } from './form-answers-page';

describe(FormAnswersPage, () => {
  it('shows what there is', async () => {
    const one = formAnswerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideFormAnswerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(FormAnswerRepositoryFake).setFormAnswers([one]);
    TestBed.createComponent(FormAnswersPage);

    expect(
      (await screen.findAllByText(formAnswerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
