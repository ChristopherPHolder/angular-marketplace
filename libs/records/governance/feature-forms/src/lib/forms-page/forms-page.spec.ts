import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { formTitle } from '@marketplace/entities/form/model';
import {
  formMother,
  provideFormRepositoryFake,
  FormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { FormsPage } from './forms-page';

describe(FormsPage, () => {
  it('shows what there is', async () => {
    const one = formMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideFormRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(FormRepositoryFake).setForms([one]);
    TestBed.createComponent(FormsPage);

    expect((await screen.findAllByText(formTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
