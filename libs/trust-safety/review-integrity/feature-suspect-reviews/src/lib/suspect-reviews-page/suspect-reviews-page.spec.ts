import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewIntegritySeed,
  provideReviewIntegrityFakes,
} from '@marketplace/trust-safety/review-integrity/testing';
import { SuspectReviewsPage } from '../suspect-reviews-page/suspect-reviews-page';

describe(SuspectReviewsPage, () => {
  it('shows what there is', async () => {
    const reviews = reviewMother.list(3, {});
    await openPage({ reviews });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Suspect reviews' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(reviewTitle(reviews[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      reviews: [
        reviewMother.build({ id: 'demo:1', title: 'Lantern' }),
        reviewMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ reviews: reviewMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const reviews = reviewMother.list(1, {});
    await openPage({ reviews }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ReviewRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reviewTitle(reviews[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ reviews: reviewMother.list(2, { status: 'pending' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ReviewRepositoryFake)
          .getReviews()
          .map(({ status }) => status),
      )
      .toEqual(['published', 'published']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = reviewMother.list(2);
    await openPage(
      {
        reviews: [
          { ...first, status: 'pending' },
          { ...second, status: 'published' },
        ],
      },
      '?status=published',
    );

    expect(
      (await screen.findAllByText(reviewTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(reviewTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ReviewIntegritySeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideReviewIntegrityFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SuspectReviewsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ReviewRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
