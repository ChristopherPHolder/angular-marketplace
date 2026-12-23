import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReportRepository } from '@marketplace/entities/report/data-access';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';
import { provideAccessReviewsFakes } from './provide-access-reviews-fakes';

describe(provideAccessReviewsFakes, () => {
  it('starts with a few reports', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccessReviewsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AccessReviewsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAccessReviewsFakes({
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
      providers: [provideAccessReviewsFakes()],
    });
    TestBed.inject(ReportRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReportRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
