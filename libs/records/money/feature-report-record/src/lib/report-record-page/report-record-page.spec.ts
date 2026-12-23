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
import { reportTitle } from '@marketplace/entities/report/model';
import {
  reportMother,
  provideReportRepositoryFake,
  ReportRepositoryFake,
} from '@marketplace/entities/report/testing';
import { ReportRecordPage } from './report-record-page';

describe(ReportRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = reportMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReportRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ReportRepositoryFake).setReports([one]);
    TestBed.createComponent(ReportRecordPage);

    expect(
      (await screen.findAllByText(reportTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
