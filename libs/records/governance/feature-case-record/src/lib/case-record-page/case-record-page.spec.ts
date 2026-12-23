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
import { caseTitle } from '@marketplace/entities/case/model';
import {
  caseMother,
  provideCaseRepositoryFake,
  CaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { CaseRecordPage } from './case-record-page';

describe(CaseRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = caseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCaseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CaseRepositoryFake).setCases([one]);
    TestBed.createComponent(CaseRecordPage);

    expect((await screen.findAllByText(caseTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
