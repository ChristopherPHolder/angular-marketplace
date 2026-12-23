import { TestBed } from '@angular/core/testing';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import { abuseReportMother } from '@marketplace/entities/abuse-report/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { userMother } from '@marketplace/entities/user/testing';
import { provideReportedFakes } from './provide-reported-fakes';

describe(provideReportedFakes, () => {
  it('knows the reports and the people they are about', async () => {
    const [report] = abuseReportMother.list(1);
    const person = userMother.build({ id: 'demo:9' });
    TestBed.configureTestingModule({
      providers: [
        provideReportedFakes({ reports: [report], people: [person] }),
      ],
    });

    await expect(
      TestBed.inject(AbuseReportRepository).get(report.id),
    ).resolves.toEqual(report);
    await expect(TestBed.inject(UserRepository).get('demo:9')).resolves.toEqual(
      person,
    );
  });
});
