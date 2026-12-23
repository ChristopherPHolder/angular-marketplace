import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  caseMother,
  provideCaseRepositoryFake,
  CaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { CasesPage } from './cases-page';

describe(CasesPage, () => {
  it('shows what there is', async () => {
    const one = caseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCaseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CaseRepositoryFake).setCases([one]);
    TestBed.createComponent(CasesPage);

    expect((await screen.findAllByText(caseTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
