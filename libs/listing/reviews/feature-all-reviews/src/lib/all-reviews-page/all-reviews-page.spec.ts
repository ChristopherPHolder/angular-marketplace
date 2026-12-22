import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewsSeed,
  provideReviewsFakes,
} from '@marketplace/listing/reviews/testing';
import { AllReviewsPage } from '../all-reviews-page/all-reviews-page';

describe(AllReviewsPage, () => {
  it('shows what there is', async () => {
    const reviews = reviewMother.list(3, { status: 'published' });
    await openPage({ reviews });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'All reviews' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(reviewTitle(reviews[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      reviews: [
        reviewMother.build({
          id: 'demo:1',
          title: 'Lantern',
          status: 'published',
        }),
        reviewMother.build({
          id: 'demo:2',
          title: 'Compass',
          status: 'published',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { reviews: reviewMother.list(2, { status: 'published' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const reviews = reviewMother.list(1, { status: 'published' });
    await openPage({ reviews }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ReviewRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reviewTitle(reviews[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: ReviewsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReviewsFakes(seed),
        provideRouter(
          [{ path: 'page', component: AllReviewsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ReviewRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
