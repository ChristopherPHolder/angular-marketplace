import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  abuseReportMother,
  provideAbuseReportRepositoryFake,
  AbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { AbuseReportsPage } from './abuse-reports-page';

describe(AbuseReportsPage, () => {
  it('shows what there is', async () => {
    const one = abuseReportMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAbuseReportRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AbuseReportRepositoryFake).setAbuseReports([one]);
    TestBed.createComponent(AbuseReportsPage);

    expect(
      (await screen.findAllByText(abuseReportTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
