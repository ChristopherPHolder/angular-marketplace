import { TestBed } from '@angular/core/testing';
import { ReviewRepository } from '@marketplace/entities/review/data-access';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { provideReviewsFakes } from './provide-reviews-fakes';

describe(provideReviewsFakes, () => {
  it('starts with a few reviews', async () => {
    TestBed.configureTestingModule({ providers: [provideReviewsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReviewsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReviewsFakes({
          reviews: [reviewMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ReviewRepositoryFake).getReviews()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReviewsFakes()] });
    TestBed.inject(ReviewRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReviewRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
