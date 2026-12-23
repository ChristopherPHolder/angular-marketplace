import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReportRepository } from '@marketplace/entities/report/data-access';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { AccountReviewsStore } from '@marketplace/seller-relations/account-reviews/data-access';
import { provideAccountReviewsFakes } from './provide-account-reviews-fakes';

describe(provideAccountReviewsFakes, () => {
  it('starts with a few reports', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccountReviewsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AccountReviewsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAccountReviewsFakes({
          reports: [reportMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ReportRepositoryFake).getReports()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccountReviewsFakes()],
    });
    TestBed.inject(ReportRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReportRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
