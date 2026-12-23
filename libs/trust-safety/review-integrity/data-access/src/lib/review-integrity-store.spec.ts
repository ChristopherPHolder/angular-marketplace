import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAbuseReportRepositoryFake } from '@marketplace/entities/abuse-report/testing';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { ReviewIntegrityStore } from './review-integrity-store';

describe(ReviewIntegrityStore, () => {
  it('lists again after something was removed', async () => {
    const { store, reviewFake } = createStore();
    reviewFake.setReviews(reviewMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(reviewMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'published', label: 'Publish' });
    expect(store.steps(reviewMother.build({ status: 'rejected' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, reviewFake } = createStore();
    const review = reviewMother.build({ status: 'pending' });
    reviewFake.setReviews([review]);

    await expect(store.move(review, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(reviewFake.getReviews()).toMatchObject([{ status: 'published' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('remove-a-review', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'trust-safety/review-integrity/remove-a-review',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideReviewRepositoryFake(),
        provideAbuseReportRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReviewIntegrityStore),
      api: TestBed.inject(ApiClientFake),
      reviewFake: TestBed.inject(ReviewRepositoryFake),
    };
  }
});
