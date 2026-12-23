import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReviewRepository } from '@marketplace/entities/review/data-access';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { provideCustomerRatingsFakes } from './provide-customer-ratings-fakes';

describe(provideCustomerRatingsFakes, () => {
  it('starts with a few reviews', async () => {
    TestBed.configureTestingModule({
      providers: [provideCustomerRatingsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CustomerRatingsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerRatingsFakes({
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
      providers: [provideCustomerRatingsFakes()],
    });
    TestBed.inject(ReviewRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReviewRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
