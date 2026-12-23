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
import { formAnswerTitle } from '@marketplace/entities/form-answer/model';
import {
  formAnswerMother,
  provideFormAnswerRepositoryFake,
  FormAnswerRepositoryFake,
} from '@marketplace/entities/form-answer/testing';
import { FormAnswerRecordPage } from './form-answer-record-page';

describe(FormAnswerRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = formAnswerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideFormAnswerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(FormAnswerRepositoryFake).setFormAnswers([one]);
    TestBed.createComponent(FormAnswerRecordPage);

    expect(
      (await screen.findAllByText(formAnswerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
