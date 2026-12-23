import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewsSeed,
  provideReviewsFakes,
} from '@marketplace/listing/reviews/testing';
import { ReviewListWidget } from '../review-list-widget/review-list-widget';

describe(ReviewListWidget, () => {
  it('shows no more than the market wants', async () => {
    mountReviewList({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(reviewMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountReviewList({ label: 'In a tab' });

    await screen.findAllByText(reviewMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Reviews' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountReviewList({ seed: { reviews: [] } });

    const words = await screen.findByText('Nobody has reviewed this yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReviewList({ seed: { reviews: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody has reviewed this yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReviewList({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'with-photos'])(
    'says what matters as “%s”',
    async (design) => {
      mountReviewList({ design });

      expect(
        (await screen.findAllByText(reviewMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountReviewList({
    seed = {
      reviews: reviewMother.list(4, {
        status: 'published',
        writtenAt: '2026-02-01T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReviewListWidget);
    return repository;
  }
});
