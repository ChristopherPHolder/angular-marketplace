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
import { formTitle } from '@marketplace/entities/form/model';
import {
  formMother,
  provideFormRepositoryFake,
  FormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { FormRecordPage } from './form-record-page';

describe(FormRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = formMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideFormRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(FormRepositoryFake).setForms([one]);
    TestBed.createComponent(FormRecordPage);

    expect((await screen.findAllByText(formTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
