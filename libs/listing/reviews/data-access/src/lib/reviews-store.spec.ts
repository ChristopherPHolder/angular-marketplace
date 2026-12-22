import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { ReviewsStore } from './reviews-store';

describe(ReviewsStore, () => {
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

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.create(reviewMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'review.posted' },
    ]);
  });

  it('counts the ones that fit', async () => {
    const { store, reviewFake } = createStore();
    reviewFake.setReviews(reviewMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideReviewRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReviewsStore),
      reviewFake: TestBed.inject(ReviewRepositoryFake),
    };
  }
});
