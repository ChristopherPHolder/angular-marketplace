import { TestBed } from '@angular/core/testing';
import { AbuseReportsStore } from '@marketplace/communication/abuse-reports/data-access';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import { provideAbuseReportsFakes } from './provide-abuse-reports-fakes';

describe(provideAbuseReportsFakes, () => {
  it('starts with a few reports', async () => {
    TestBed.configureTestingModule({ providers: [provideAbuseReportsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AbuseReportsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAbuseReportsFakes({
          abuseReports: [abuseReportMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(AbuseReportRepositoryFake).getAbuseReports(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAbuseReportsFakes()] });
    TestBed.inject(AbuseReportRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AbuseReportRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
