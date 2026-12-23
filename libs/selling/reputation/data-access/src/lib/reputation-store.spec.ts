import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { ReputationStore } from './reputation-store';

describe(ReputationStore, () => {
  it('leaves out what isn’t public', async () => {
    const { store, fake } = createStore();
    fake.setReviews([
      reviewMother.build({ id: 'demo:1', status: 'published' }),
      reviewMother.build({ id: 'demo:2', status: 'hidden' }),
    ]);

    const page = TestBed.runInInjectionContext(() => store.list());

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:1']);
  });

  it('counts again after an answer', async () => {
    const { store, fake } = createStore();
    const review = reviewMother.build({
      status: 'published',
      answer: undefined,
    });
    fake.setReviews([review]);
    const open = TestBed.runInInjectionContext(() =>
      store.count({ answer: '-' }),
    );
    await expect.poll(() => open()).toBe(1);

    await store.answer(review, 'Thank you!');

    await expect.poll(() => open()).toBe(0);
    expect(fake.getReviews()).toMatchObject([{ answer: 'Thank you!' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideReviewRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReputationStore),
      fake: TestBed.inject(ReviewRepositoryFake),
    };
  }
});
