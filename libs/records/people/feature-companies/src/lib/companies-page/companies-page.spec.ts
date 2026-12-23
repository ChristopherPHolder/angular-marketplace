import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { companyTitle } from '@marketplace/entities/company/model';
import {
  companyMother,
  provideCompanyRepositoryFake,
  CompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { CompaniesPage } from './companies-page';

describe(CompaniesPage, () => {
  it('shows what there is', async () => {
    const one = companyMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCompanyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CompanyRepositoryFake).setCompanies([one]);
    TestBed.createComponent(CompaniesPage);

    expect(
      (await screen.findAllByText(companyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
