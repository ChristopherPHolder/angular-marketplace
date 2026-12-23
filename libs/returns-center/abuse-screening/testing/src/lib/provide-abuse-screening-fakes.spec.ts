import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import { provideAbuseScreeningFakes } from './provide-abuse-screening-fakes';

describe(provideAbuseScreeningFakes, () => {
  it('starts with a few reports', async () => {
    TestBed.configureTestingModule({
      providers: [provideAbuseScreeningFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AbuseScreeningStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAbuseScreeningFakes({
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
      providers: [provideAbuseScreeningFakes()],
    });
    TestBed.inject(AbuseReportRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AbuseReportRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
