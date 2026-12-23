import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  CustomerRatingsSeed,
  provideCustomerRatingsFakes,
} from '@marketplace/field-service/customer-ratings/testing';
import { RatingTrendsPage } from '../rating-trends-page/rating-trends-page';

describe(RatingTrendsPage, () => {
  it('shows the newest', async () => {
    openPage({ reviews: [reviewMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          reviewTitle(reviewMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ reviews: reviewMother.list(3, { status: 'pending' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('In review')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ reviews: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reviewTitle(reviewMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Visit ratings/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/field-service/customer-ratings');
  });

  function openPage(seed: CustomerRatingsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerRatingsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ReviewRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RatingTrendsPage);
    return fake;
  }
});
