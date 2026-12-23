import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReviewRepository } from '@marketplace/entities/review/data-access';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import { provideReviewIntegrityFakes } from './provide-review-integrity-fakes';

describe(provideReviewIntegrityFakes, () => {
  it('starts with a few reviews', async () => {
    TestBed.configureTestingModule({
      providers: [provideReviewIntegrityFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReviewIntegrityStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReviewIntegrityFakes({
          reviews: [reviewMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ReviewRepositoryFake).getReviews()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideReviewIntegrityFakes()],
    });
    TestBed.inject(ReviewRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReviewRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
