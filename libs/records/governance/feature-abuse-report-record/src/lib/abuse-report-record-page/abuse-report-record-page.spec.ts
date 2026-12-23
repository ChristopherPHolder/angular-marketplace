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
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  abuseReportMother,
  provideAbuseReportRepositoryFake,
  AbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { AbuseReportRecordPage } from './abuse-report-record-page';

describe(AbuseReportRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = abuseReportMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAbuseReportRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AbuseReportRepositoryFake).setAbuseReports([one]);
    TestBed.createComponent(AbuseReportRecordPage);

    expect(
      (await screen.findAllByText(abuseReportTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
