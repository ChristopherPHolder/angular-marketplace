import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  reportMother,
  provideReportRepositoryFake,
  ReportRepositoryFake,
} from '@marketplace/entities/report/testing';
import { ReportsPage } from './reports-page';

describe(ReportsPage, () => {
  it('shows what there is', async () => {
    const one = reportMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReportRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ReportRepositoryFake).setReports([one]);
    TestBed.createComponent(ReportsPage);

    expect(
      (await screen.findAllByText(reportTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
