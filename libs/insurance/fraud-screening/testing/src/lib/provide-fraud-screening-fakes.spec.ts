import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import { provideFraudScreeningFakes } from './provide-fraud-screening-fakes';

describe(provideFraudScreeningFakes, () => {
  it('starts with a few reports', async () => {
    TestBed.configureTestingModule({
      providers: [provideFraudScreeningFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(FraudScreeningStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFraudScreeningFakes({
          abuseReports: [abuseReportMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(AbuseReportRepositoryFake).getAbuseReports(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideFraudScreeningFakes()],
    });
    TestBed.inject(AbuseReportRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AbuseReportRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
