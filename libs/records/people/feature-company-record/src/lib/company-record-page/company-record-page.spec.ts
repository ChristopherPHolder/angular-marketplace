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
import { companyTitle } from '@marketplace/entities/company/model';
import {
  companyMother,
  provideCompanyRepositoryFake,
  CompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { CompanyRecordPage } from './company-record-page';

describe(CompanyRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = companyMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCompanyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CompanyRepositoryFake).setCompanies([one]);
    TestBed.createComponent(CompanyRecordPage);

    expect(
      (await screen.findAllByText(companyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
